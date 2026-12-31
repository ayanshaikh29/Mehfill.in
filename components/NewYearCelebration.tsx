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
  const [copied, setCopied] = useState(false);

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

    const burst = (x: number, y: number) => {
      const count = window.innerWidth < 640 ? 18 : 28;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.4 + Math.random() * 2.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: colors[i % colors.length],
          r: 1.8 + Math.random() * 1.8,
        });
      }
    };

    // Initial celebratory bursts
    burst(canvas.width * 0.22, canvas.height * 0.22);
    burst(canvas.width * 0.78, canvas.height * 0.2);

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

      {/* Festive Top Announcement Banner */}
      {bannerOpen && (
        <div className="fixed top-0 inset-x-0 z-[65] bg-gradient-to-r from-[#241118] via-[#6B1D2A] to-[#241118] text-[#FAF3E0] border-b border-[#D4AF37]/40 shadow-md">
          <div className="mx-auto max-w-6xl px-3 py-2 flex items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-[#F5C542] shrink-0" />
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
