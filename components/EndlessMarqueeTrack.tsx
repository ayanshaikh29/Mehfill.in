"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface EndlessMarqueeTrackProps {
  children: React.ReactNode;
  paused: boolean;
  onTogglePause: () => void;
  fadeFromClass?: string;
  speedPxPerFrame?: number;
  resetKey?: string;
}

export default function EndlessMarqueeTrack({
  children,
  paused,
  onTogglePause,
  fadeFromClass = "from-[#faf6f0]",
  speedPxPerFrame = 0.65,
  resetKey,
}: EndlessMarqueeTrackProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const hoveringRef = useRef(false);
  const [hovering, setHovering] = useState(false);

  // Reset scroll position when category changes
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [resetKey]);

  // Smooth endless marquee using scrollLeft so pausing stays at exact position
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let acc = 0;

    const tick = () => {
      if (!paused && !hoveringRef.current && el.scrollWidth > el.clientWidth) {
        acc += speedPxPerFrame;
        if (acc >= 1) {
          const step = Math.floor(acc);
          acc -= step;
          el.scrollLeft += step;
          const half = el.scrollWidth / 2;
          if (half > 0 && el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, speedPxPerFrame]);

  const slide = (dir: -1 | 1, e: React.MouseEvent) => {
    e.stopPropagation();
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (dir === -1 && el.scrollLeft < 20 && half > 0) {
      el.scrollLeft = half;
    } else if (dir === 1 && half > 0 && el.scrollLeft >= half) {
      el.scrollLeft -= half;
    }
    el.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  return (
    <div
      onMouseEnter={() => {
        hoveringRef.current = true;
        setHovering(true);
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
        setHovering(false);
      }}
      onClick={onTogglePause}
      title={paused ? "Tap to resume auto-scroll" : "Tap to pause & slide manually"}
      className="relative w-full overflow-hidden cursor-pointer select-none"
    >
      {/* Soft Edge Fades */}
      <div className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-14 bg-gradient-to-r ${fadeFromClass} to-transparent`} />
      <div className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-14 bg-gradient-to-l ${fadeFromClass} to-transparent`} />

      {/* Slide Controls — shown when user taps/pauses (or hovers on desktop) */}
      {(paused || hovering) && (
        <>
          <button
            type="button"
            onClick={(e) => slide(-1, e)}
            aria-label="Slide left"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-white/95 backdrop-blur-md border border-charcoal/15 text-charcoal shadow-[0_8px_24px_rgba(28,25,23,0.18)] flex items-center justify-center hover:bg-charcoal hover:text-white transition-all active:scale-90"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <motion.button
            type="button"
            onClick={(e) => slide(1, e)}
            aria-label="Slide right"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 inline-flex items-center gap-1 rounded-full bg-charcoal/90 hover:bg-[#822433] backdrop-blur-md border border-white/20 px-3 py-2 sm:px-3.5 sm:py-2.5 text-ivory shadow-[0_10px_28px_rgba(28,25,23,0.28)] transition-colors active:scale-95"
          >
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase">
              Slide
            </span>
            <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-champagne" />
          </motion.button>
        </>
      )}

      {/* Scrollable Horizontal Track */}
      <div
        ref={trackRef}
        className="flex gap-3.5 sm:gap-6 overflow-x-auto py-2 px-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </div>
  );
}
