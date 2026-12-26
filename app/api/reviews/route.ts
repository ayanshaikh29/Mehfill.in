import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendAdminWhatsApp } from "@/lib/admin-notify";

function sanitize(s: string, max: number): string {
  return s.replace(/[<>"'`]/g, "").trim().slice(0, max);
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const name = sanitize(String(body.name || ""), 80);
    const city = sanitize(String(body.city || ""), 80);
    const message = sanitize(String(body.message || ""), 600);
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

    if (!name || message.length < 5) {
      return NextResponse.json({ error: "Please enter your name and a short review." }, { status: 400 });
    }

    // Attempt saving to Supabase `reviews` table (gracefully skip if table doesn't exist yet)
    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
        const admin = createAdminClient();
        await admin.from("reviews").insert({
          name,
          city: city || null,
          rating,
          message,
        });
      }
    } catch {
      // Telegram alert still guarantees the owner receives & sees every review
    }

    const stars = "★".repeat(rating) + "☆".repeat(5 - rating);
    await sendAdminWhatsApp(
      `New Customer Review!\n${stars} (${rating}/5)\nFrom: ${name}${city ? ` (${city})` : ""}\n"${message}"`
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not submit review." }, { status: 500 });
  }
}
