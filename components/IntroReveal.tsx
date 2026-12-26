"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Module-level flag: resets on every full browser load / refresh (F5),
// while staying true during client-side Next.js <Link> navigation.
let introCompletedInSpa = false;

// Cinematic entry: logo reveal film plays fullscreen BEFORE the website is
// revealed on every fresh page load / refresh (desktop film on large screens,
// portrait film on mobile), then the curtain swipes up smoothly.
export default function IntroReveal() {
  const [visible, setVisible] = useState(!introCompletedInSpa);
  const [leaving, setLeaving] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    introCompletedInSpa = true;
    setLeaving(true);
  }, []);

  useEffect(() => {
    const p = window.location.pathname || "";
    if (
      introCompletedInSpa ||
      p.startsWith("/demo/") ||
      /^\/site-(?:1[0-4]|[1-9])(?:\/|$)/.test(p) ||
      p.startsWith("/admin") ||
      p.startsWith("/dashboard")
    ) {
      introCompletedInSpa = true;
      setVisible(false);
      return;
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    ) {
      introCompletedInSpa = true;
      setVisible(false);
      return;
    }

    // Lock scroll while intro curtain is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Pick video immediately on mount so buffering starts right away
    setSrc(window.innerWidth < 768 ? "/intro-mobile-opt.mp4" : "/intro-desktop-opt.mp4");

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Explicitly trigger muted playback as soon as video element mounts with src
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !src) return;
    v.muted = true;
    v.defaultMuted = true;
    const p = v.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        // If browser still blocks autoplay, keep SKIP visible or fallback on timer
      });
    }
  }, [src]);

  // Safety net: never trap the visitor if the network stalls
  useEffect(() => {
    if (!visible) return;
    const id = setTimeout(finish, 11000);
    return () => clearTimeout(id);
  }, [visible, finish]);

  // Unmount after the swipe-up completes + restore scrolling
  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 950);
    return () => clearTimeout(id);
  }, [leaving]);

  if (!visible) return null;

  return (
    <motion.div
      id="mf-intro-overlay"
      aria-hidden={leaving}
      className="fixed inset-0 z-[100] bg-ivory will-change-transform flex items-center justify-center overflow-hidden"
      initial={{ y: 0 }}
      animate={{ y: leaving ? "-100%" : 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {src && (
        <video
          ref={videoRef}
          key={src}
          src={src}
          autoPlay
          muted
          playsInline
          preload="auto"
          onCanPlay={(e) => {
            const v = e.currentTarget;
            v.muted = true;
            if (v.paused) v.play().catch(() => {});
          }}
          onEnded={finish}
          onError={finish}
          style={{ transform: "translateZ(0)" }}
          className="h-full w-full object-cover"
        />
      )}

      {!leaving && (
        <button
          type="button"
          onClick={finish}
          className="absolute bottom-14 right-6 z-10 min-h-[44px] min-w-[44px] rounded-full bg-terracotta px-5 py-2 text-[11px] font-bold tracking-[0.25em] text-ivory shadow-md transition-colors hover:bg-terracotta-deep"
        >
          SKIP
        </button>
      )}
    </motion.div>
  );
}
