"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Copy, Sparkles, X } from "lucide-react";

// Auto-expires automatically after 15 days (Jan 16, 2027 end of day IST)
const NEW_YEAR_EXPIRY = new Date("2027-01-16T23:59:59+05:30").getTime();

export default function NewYearCelebration() {
  const pathname = usePathname() || "";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [popupOpen, setPopupOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const burstRef = useRef<((x: number, y: number, big?: boolean) => void) | null>(null);
  const popupTimerRef = useRef<number | null>(null);

  const triggerPopup = () => {
    setPopupOpen(true);
    if (popupTimerRef.current) window.clearTimeout(popupTimerRef.current);
    popupTimerRef.current = window.setTimeout(() => {
      setPopupOpen(false);
    }, 5200);
  };

  // Skip inside live demos, static templates, editor & admin
  const isExcluded =
    pathname.startsWith("/demo/") ||
    pathname.startsWith("/i/") ||
    /^\/site-\d+(?:\/|$)/.test(pathname) ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/dashboard");

  useEffect(() => {
    if (isExcluded) {
      setActive(false);
      return;
    }
    setActive(Date.now() <= NEW_YEAR_EXPIRY);
  }, [isExcluded]);

  useEffect(() => {
    const showBanner = active && !isExcluded && bannerOpen;
    document.documentElement.style.setProperty("--ny-banner-h", showBanner ? "36px" : "0px");
    return () => {
      document.documentElement.style.setProperty("--ny-banner-h", "0px");
    };
  }, [active, isExcluded, bannerOpen]);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = { x: number; y: number; vx: number; vy: number; life: number; color: string; r: number };
    const particles: Particle[] = [];
    const colors = ["#F5C542", "#FF6B6B", "#FFD97D", "#FFF3C4", "#D4AF37", "#FF9F1C"];

    const burst = (x: number, y: number, big = false) => {
      const baseCount = window.innerWidth < 640 ? 20 : 32;
      const count = big ? Math.round(baseCount * 1.45) : baseCount;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (big ? 2.1 : 1.4) + Math.random() * (big ? 3.8 : 2.8);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: colors[i % colors.length],
          r: (big ? 2.2 : 1.8) + Math.random() * 2,
        });
      }
      if (big) {
        for (let i = 0; i < 12; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.8 + Math.random() * 2;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0.9,
            color: "#FFFFFF",
            r: 1.5 + Math.random() * 1.2,
          });
        }
      }
    };
    burstRef.current = burst;

    // Initial celebratory bursts
    burst(canvas.width * 0.22, canvas.height * 0.22, true);
    burst(canvas.width * 0.78, canvas.height * 0.2, true);

    // Show unique 2027 popup once per session and auto-hide
    try {
      const key = "mehfill_ny2027_popup_shown";
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        triggerPopup();
      }
    } catch {
      triggerPopup();
    }

    const onPointerDown = (e: PointerEvent) => {
      burst(e.clientX, e.clientY, true);
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    const timer = window.setInterval(() => {
      if (particles.length < 90) {
        burst(
          canvas.width * (0.15 + Math.random() * 0.7),
          canvas.height * (0.12 + Math.random() * 0.32)
        );
      }
    }, 2400);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life -= 0.015;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      if (popupTimerRef.current) window.clearTimeout(popupTimerRef.current);
      burstRef.current = null;
    };
  }, [active]);

  if (!active || isExcluded) return null;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText("NEWYEAR");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      {/* Subtle Live Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[55]"
      />

      {/* Festive Auto-Dismissing 2027 Popup */}
      {popupOpen && (
        <div
          role="dialog"
          aria-live="polite"
          className="fixed inset-x-0 top-16 sm:top-20 z-[70] flex justify-center px-4 pointer-events-none"
        >
          <div className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#241118] via-[#4A1220] to-[#1D0B12] p-5 text-center text-[#FAF3E0] shadow-2xl shadow-black/40 animate-in fade-in zoom-in-95 duration-300">
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              aria-label="Close Happy New Year popup"
              className="absolute right-2.5 top-2.5 rounded-full p-1 text-[#FAF3E0]/70 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#F5C542]/40 bg-[#F5C542]/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C542]">
              <Sparkles className="h-3 w-3" /> Welcome 2027
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Happy New Year <span className="text-[#F5C542]">2027</span>
            </h3>
            <p className="mt-1.5 text-xs text-[#FAF3E0]/85">
              Tap anywhere to pop crackers! Celebrate with <strong className="text-white">Flat 20% OFF</strong> on all invitations.
            </p>
            <button
              type="button"
              onClick={copyCode}
              className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#F5C542] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#241118] hover:bg-[#FFD97D] transition-colors cursor-pointer"
            >
              <span>USE CODE: NEWYEAR</span>
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
            {/* Auto-dismiss progress bar */}
            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full bg-gradient-to-r from-[#F5C542] via-[#FFD97D] to-[#FF6B6B]"
                style={{ animation: "nyShrink 5.2s linear forwards" }}
              />
            </div>
            <style>{`@keyframes nyShrink { from { width: 100%; } to { width: 0%; } }`}</style>
          </div>
        </div>
      )}

      {/* Festive Top Announcement Banner */}
      {bannerOpen && (
        <div className="fixed top-0 inset-x-0 z-[65] bg-gradient-to-r from-[#241118] via-[#6B1D2A] to-[#241118] text-[#FAF3E0] border-b border-[#D4AF37]/40 shadow-md">
          <div className="mx-auto max-w-6xl px-3 py-2 flex items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-medium">
            <button
              type="button"
              onClick={() => {
                burstRef.current?.(window.innerWidth * 0.5, window.innerHeight * 0.28, true);
                triggerPopup();
              }}
              className="inline-flex items-center gap-1 text-[#F5C542] hover:text-[#FFD97D] shrink-0 cursor-pointer"
              title="Pop New Year 2027 crackers"
              aria-label="Pop New Year 2027 crackers"
            >
              <Sparkles className="h-3.5 w-3.5" />
            </button>
            <span className="truncate">
              <strong className="text-[#F5C542]">Happy New Year 2027!</strong> Flat{" "}
              <strong className="text-white">20% OFF</strong> with code
            </span>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex items-center gap-1 rounded-full bg-[#F5C542] text-[#241118] px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wider hover:bg-[#FFD97D] transition-colors shrink-0 cursor-pointer"
              title="Copy coupon code"
            >
              <span>NEWYEAR</span>
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            </button>
            <button
              type="button"
              onClick={() => setBannerOpen(false)}
              aria-label="Dismiss New Year banner"
              className="ml-1 text-[#FAF3E0]/70 hover:text-white shrink-0 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
