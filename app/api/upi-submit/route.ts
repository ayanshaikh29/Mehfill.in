import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { validateCoupon } from "@/lib/coupons";
import { getPlan } from "@/lib/plans";
import { sendAdminWhatsApp } from "@/lib/admin-notify";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function rateLimit(ip: string, limit = 10, windowMs = 60_000): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (record.count >= limit) return false;
  record.count++;
  return true;
}

function sanitize(str: string, maxLen: number): string {
  return str.replace(/[<>\"'`]/g, "").slice(0, maxLen).trim();
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  }

  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ error: "backend_not_connected" }, { status: 503 });
    }
    const fd = await request.formData();
    const plan = sanitize(String(fd.get("plan") || ""), 40);
    const amount = Number(fd.get("amount") || 0);
    const customer_name = sanitize(String(fd.get("customer_name") || ""), 120);
    const whatsapp_raw = sanitize(String(fd.get("whatsapp") || ""), 30).replace(/\D/g, "");
    const txn_id = sanitize(String(fd.get("txn_id") || ""), 60).replace(/[^a-zA-Z0-9]/g, "");
    const shot = fd.get("screenshot");

    // Registration fields
    const email = sanitize(String(fd.get("email") || ""), 120);
    const mobile = sanitize(String(fd.get("mobile") || ""), 30).replace(/\D/g, "");
    const city = sanitize(String(fd.get("city") || ""), 60);
    const state = sanitize(String(fd.get("state") || ""), 60);
    const pincode = sanitize(String(fd.get("pincode") || ""), 10);
    const occasion = sanitize(String(fd.get("occasion") || ""), 40);
    const event_date = sanitize(String(fd.get("event_date") || ""), 20);
    const venue_name = sanitize(String(fd.get("venue_name") || ""), 120);
    const venue_address = sanitize(String(fd.get("venue_address") || ""), 200);
    const template_slug = sanitize(String(fd.get("template_slug") || ""), 40);
    const coupon_code = sanitize(String(fd.get("coupon_code") || ""), 40).toUpperCase();

    if (!plan || !amount || !customer_name || !whatsapp_raw || !txn_id) {
      return NextResponse.json({ error: "Missing details." }, { status: 400 });
    }

    // Recompute the amount server-side from the plan + coupon — never trust
    // the client-supplied figure for the payable total.
    const planObj = getPlan(plan);
    if (!planObj) {
      return NextResponse.json({ error: "Unknown package selected." }, { status: 400 });
    }
    let couponCode: string | null = null;
    let discount = 0;
    if (coupon_code) {
      const result = await validateCoupon(coupon_code, planObj.price);
      if (!result.ok || !result.coupon) {
        return NextResponse.json({ error: result.error || "Invalid coupon." }, { status: 400 });
      }
      couponCode = result.coupon.code;
      discount = result.coupon.discountAmount;
    }
    const expected = planObj.price - discount;
    if (amount !== expected) {
      return NextResponse.json({ error: "Amount does not match the selected package." }, { status: 400 });
    }

    // Normalize to 12-digit Indian format: form collects 10 digits.
    let digits = whatsapp_raw;
    if (/^91\d{10}$/.test(digits)) {
      // already fine
    } else if (/^\d{10}$/.test(digits)) {
      digits = "91" + digits;
    } else if (/^0\d{10}$/.test(digits)) {
      digits = "91" + digits.slice(1);
    }
    const whatsapp = digits;

    // Validate WhatsApp number (Indian format)
    if (!/^91\d{10}$/.test(whatsapp)) {
      return NextResponse.json({ error: "Invalid WhatsApp number. Use your 10-digit mobile number." }, { status: 400 });
    }

    let user_email: string | null = null;
    let user_id: string | null = null;
    try {
      const supabase = await createClient();
      const { data } = await supabase.auth.getUser();
      user_email = data.user?.email ?? null;
      user_id = data.user?.id ?? null;
    } catch {
      // Guests can pay too.
    }

    const admin = createAdminClient();

    // Screenshot is mandatory — reject early without it.
    if (!(shot instanceof File) || shot.size === 0) {
      return NextResponse.json({ error: "Payment screenshot is required." }, { status: 400 });
    }
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(shot.type)) {
      return NextResponse.json({ error: "Invalid file type. Use JPG, PNG, or WebP." }, { status: 400 });
    }
    if (shot.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "Screenshot must be under 5MB." }, { status: 400 });
    }
    // Required screenshot → payment-proofs bucket (created on demand).
    let screenshot_url: string | null = null;
    try {
      await admin.storage.createBucket("payment-proofs", { public: true });
    } catch {
      // Bucket probably already exists.
    }
    const ext = (shot.name.split(".").pop() || "jpg").slice(0, 5);
    const key = `${Date.now()}_${txn_id.slice(0, 20)}.${ext}`;
    const { error: upErr } = await admin.storage.from("payment-proofs").upload(key, shot, {
      contentType: shot.type || "image/jpeg",
    });
    if (upErr) {
      return NextResponse.json({ error: "Could not save screenshot. Please try again or send it on WhatsApp." }, { status: 500 });
    }
    screenshot_url = admin.storage.from("payment-proofs").getPublicUrl(key).data.publicUrl;

    const { data: row, error } = await admin
      .from("upi_payments")
      .insert({
        user_email,
        plan,
        amount,
        customer_name,
        whatsapp,
        txn_id,
        screenshot_url,
        status: "pending",
        coupon_code: couponCode,
        discount,
        // New registration fields
        email,
        mobile,
        city,
        state,
        pincode,
        occasion,
        event_date,
        venue_name,
        venue_address,
        template_slug,
      })
      .select("id")
      .single();
    if (error) return NextResponse.json({ error: "Could not save. Please send details on WhatsApp." }, { status: 500 });

    // Mirror into the unified orders table so the owner can verify once
    // and the invitation pipeline stays consistent with Razorpay orders.
    if (email) {
      const pkg = plan.includes("premium") ? "premium" : "basic";
      await admin.from("orders").insert({
        user_email: email,
        user_id,
        plan: pkg,
        package: pkg,
        template_slug: template_slug || null,
        amount,
        status: "pending_verification",
        payment_method: "upi_manual",
        razorpay_order_id: null,
        coupon_code: couponCode,
        discount,
      });
    }

    await sendAdminWhatsApp(
      `New UPI Payment Pending Verification!\nName: ${customer_name}\nAmount: Rs.${amount}\nPlan: ${plan}\nTemplate: ${template_slug || "-"}\nUTR: ${txn_id}\nWA: ${whatsapp}\nApprove: https://mehfill.in/admin`
    );

    return NextResponse.json({ ok: true, id: row.id });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please send details on WhatsApp." }, { status: 500 });
  }
}