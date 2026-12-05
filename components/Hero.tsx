"use client";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Volume2, VolumeX, ShieldCheck, Heart } from "lucide-react";
import MehfillAura from "./effects/MehfillAura";
import { useEffect, useRef, useState } from "react";
import { useT } from "./i18n/I18nProvider";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const t = useT();
  const [finePointer, setFinePointer] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(mq.matches && window.innerWidth >= 1024);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enableParallax = finePointer && !reduce;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const phoneX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const phoneY = useTransform(sy, [-0.5, 0.5], [-7, 7]);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const onMove = (e: React.MouseEvent) => {
    if (!enableParallax) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative overflow-hidden pt-28 md:pt-36 pb-8 md:pb-12">
      {/* Ambient wedding season background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -right-20 h-[260px] w-[260px] rounded-full bg-champagne/25 blur-[80px] md:-top-32 md:-right-32 md:h-[480px] md:w-[480px] md:blur-[120px]" />
        <div className="absolute top-1/3 -left-24 h-[240px] w-[240px] rounded-full bg-terracotta/15 blur-[80px] md:-left-40 md:h-[420px] md:w-[420px] md:blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 h-[200px] w-[280px] rounded-full bg-amber-500/10 blur-[70px] md:h-[300px] md:w-[500px] md:blur-[100px]" />
      </div>

      <MehfillAura variant="hero" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-8 items-center">
        {/* Left Column: Headline & Action */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full bg-terracotta/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] uppercase text-terracotta mb-4"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t("hero.badge")}</span>
          </motion.div>

          <h1 className="font-serif font-light leading-[0.98] tracking-tight text-[13.5vw] sm:text-6xl md:text-7xl xl:text-[5.4rem] text-balance">
            <span className="block overflow-hidden">
              <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
                {t("hero.l1")}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block italic font-medium text-terracotta-deep" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
                {t("hero.l2")}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}>
                {t("hero.l3")}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-6 max-w-md text-[15.5px] md:text-lg leading-relaxed text-charcoal/65"
          >
            {t("hero.sub")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link href="/templates" className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-ivory hover:bg-espresso transition-all shadow-lg hover:shadow-xl">
              Get Your Digital Invitation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#designs" className="inline-flex items-center gap-2 rounded-full border hairline px-7 py-3.5 text-sm font-semibold hover:border-charcoal/30 bg-white/70 backdrop-blur transition-all shadow-sm">
              View All Demos
            </a>
          </motion.div>

          {/* Ultra Crisp Trust Stats Badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-8 pt-6 border-t border-charcoal/10 flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border hairline px-3.5 py-1.5 shadow-sm backdrop-blur">
              <div className="h-6 w-6 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <span className="text-[12px] font-bold text-charcoal">Handcrafted for Life&apos;s Celebrations</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border hairline px-3.5 py-1.5 shadow-sm backdrop-blur">
              <div className="h-6 w-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                <ShieldCheck className="h-3.5 w-3.5" />
              </div>
              <span className="text-[12px] font-bold text-charcoal">100% Private & Verified</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border hairline px-3.5 py-1.5 shadow-sm backdrop-blur">
              <div className="h-6 w-6 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500">
                <Heart className="h-3.5 w-3.5 fill-rose-500" />
              </div>
              <span className="text-[12px] font-bold text-charcoal">Website + Video Invitations</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Natural Titanium iPhone 15 Pro Mockup with Full-Screen Video Invitation */}
        <div className="relative mx-auto w-full max-w-[380px] flex items-center justify-center py-4">
          <motion.div
            style={enableParallax ? { x: phoneX, y: phoneY } : undefined}
            className="relative z-10 w-full flex justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[290px] sm:w-[320px] aspect-[780/1634] rounded-[3.1rem] p-[3px] bg-[linear-gradient(145deg,#dad7d0_0%,#9b9890_22%,#cbc8c0_50%,#7d7a73_78%,#cfccc5_100%)]"
              style={{
                boxShadow:
                  "22px 28px 55px rgba(20, 16, 12, 0.28), 8px 12px 22px rgba(20, 16, 12, 0.14), 0 1px 3px rgba(0, 0, 0, 0.12)",
              }}
            >
              {/* Side Hardware Buttons */}
              <div className="absolute -left-[3px] top-[76px] h-5 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
              <div className="absolute -left-[3px] top-[110px] h-10 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
              <div className="absolute -left-[3px] top-[158px] h-10 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
              <div className="absolute -right-[3px] top-[128px] h-14 w-[3px] rounded-r-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />

              {/* Inner Black Glass Bezel */}
              <div className="relative w-full h-full flex flex-col rounded-[2.95rem] p-[8px] bg-[#0a0a0b] ring-1 ring-white/10">
                {/* Dynamic Island with Camera Lens */}
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 z-30 h-[19px] w-[82px] rounded-full bg-black flex items-center justify-end pr-2 shadow-[0_1px_2px_rgba(255,255,255,0.08)] pointer-events-none">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#131826] ring-1 ring-white/10 flex items-center justify-center">
                    <span className="h-1 w-1 rounded-full bg-[#3b66b0]/70" />
                  </span>
                </div>

                {/* Full-Screen Video Invitation inside Phone */}
                <div
                  className="relative w-full flex-1 min-h-0 rounded-[2.45rem] overflow-hidden bg-black"
                  style={{ transform: "translateZ(0)" }}
                >
                  <video
                    ref={videoRef}
                    src="/videos/vid-2.mp4"
                    poster="/videos/vid-2-poster.jpg"
                    autoPlay
                    muted
                    playsInline
                    loop
                    preload="auto"
                    className="h-full w-full object-cover"
                  />

                  {/* Subtle Sound Toggle Button inside Bottom Right */}
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={muted ? "Unmute video sound" : "Mute video sound"}
                    className="absolute bottom-5 right-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/25 px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase text-white shadow-md transition-all active:scale-95"
                  >
                    {muted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-champagne" />
                        <span>Sound</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-champagne" />
                        <span>Muted Off</span>
                      </>
                    )}
                  </button>

                  {/* Home Indicator */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 h-1 w-20 rounded-full bg-white/40 pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Marquee ticker with wedding season occasions */}
      <div className="relative mt-12 md:mt-14 border-y hairline bg-gradient-to-r from-cream/70 via-champagne/10 to-cream/70 py-3.5 overflow-hidden">
        <div className="marquee-track flex w-max whitespace-nowrap gap-10 font-serif text-lg md:text-xl italic text-charcoal/70">
          {Array(2).fill(["✦ Shubh Vivah", "Video Invitations", "Nikah & Walima", "Haldi & Mehndi", "Sangeet Night", "Royal Baraat", "Anand Karaj", "Ring Ceremony", "Grand Reception", "Shaadi Season 2026"].join("  •  ")).map((s, i) => (
            <span key={i} className="pr-10">{s}  • </span>
          ))}
        </div>
      </div>
    </section>
  );
}
