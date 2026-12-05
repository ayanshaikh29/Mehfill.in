"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Eye, Film, Pause, Play, Sparkles, X } from "lucide-react";
import { VIDEO_INVITATIONS, type VideoInvitationItem } from "@/lib/video-invitations";
import { WhatsAppIcon } from "./BrandIcons";
import { waLink } from "@/lib/contact";
import { Reveal } from "./Reveal";
import EndlessMarqueeTrack from "./EndlessMarqueeTrack";

function videoBuyMessage(item: VideoInvitationItem) {
  return (
    `Hi Mehfill! I want to buy this Digital Video Invitation:\n\n` +
    `• Design: ${item.title} (${item.occasion})\n` +
    `• Video Preview: https://mehfill.in${item.videoUrl}\n\n` +
    `Please share the next steps to personalise it for my celebration!`
  );
}

function VideoCard({
  item,
  onView,
}: {
  item: VideoInvitationItem;
  onView: (item: VideoInvitationItem) => void;
}) {
  return (
    <article className="shrink-0 snap-start w-[215px] sm:w-[290px] lg:w-[320px] bg-white rounded-2xl sm:rounded-[1.75rem] p-2 sm:p-3.5 md:p-4 border border-[#e7ddcf] shadow-[0_4px_20px_rgba(35,22,12,0.05)] hover:shadow-[0_14px_34px_rgba(35,22,12,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col group">
      {/* 9:16 Vertical Poster Preview (click opens iPhone mockup) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onView(item);
        }}
        aria-label={`View ${item.title} in iPhone preview`}
        className="relative w-full aspect-[9/15.5] rounded-xl sm:rounded-[1.25rem] overflow-hidden bg-[#161210] text-left cursor-pointer"
      >
        <Image
          src={item.poster}
          alt={`${item.title} video invitation preview`}
          fill
          sizes="(max-width: 640px) 215px, 320px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25 pointer-events-none" />

        {/* Center Play Icon */}
        <span className="absolute inset-0 m-auto h-12 w-12 rounded-full bg-white/90 shadow-lg flex items-center justify-center text-[#822433] group-hover:scale-110 transition-transform">
          <Play className="h-5 w-5 ml-0.5 fill-[#822433]" />
        </span>

        {/* Top-Left Badge */}
        {item.badge && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 rounded-full bg-[#822433] px-2 sm:px-2.5 py-0.5 text-[7.5px] sm:text-[9.5px] font-bold tracking-wider uppercase text-white shadow-sm">
            {item.badge}
          </span>
        )}

        {/* Top-Right Duration Pill */}
        <span className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 px-2 py-0.5 text-[8.5px] sm:text-[10px] font-semibold text-white">
          <Film className="h-2.5 w-2.5 text-champagne" />
          {item.duration}
        </span>
      </button>

      {/* Card Details */}
      <div className="pt-2 sm:pt-3.5 pb-0.5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-serif font-semibold text-[11.5px] sm:text-[14.5px] text-charcoal line-clamp-1">
            {item.title}
          </h3>
          <p className="mt-0.5 text-[9.5px] sm:text-[11.5px] text-charcoal/55 line-clamp-1">
            {item.tagline}
          </p>
        </div>

        {/* Bottom Action Buttons (VIEW in iPhone & BUY on WhatsApp) */}
        <div className="mt-2 sm:mt-3.5 grid grid-cols-2 gap-1 sm:gap-2 pt-1.5 sm:pt-2 border-t border-[#f2ebe0]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onView(item);
            }}
            className="inline-flex items-center justify-center gap-1 rounded-full border border-charcoal/20 bg-white hover:bg-charcoal/[0.04] py-1 sm:py-2 text-[8px] sm:text-[10.5px] font-bold tracking-wider text-charcoal uppercase transition-all active:scale-95"
          >
            <Eye className="h-3 w-3 text-terracotta hidden sm:inline" />
            <span>VIEW</span>
          </button>
          <a
            href={waLink(videoBuyMessage(item))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center justify-center gap-1 rounded-full bg-[#822433] hover:bg-[#6c1d29] py-1 sm:py-2 text-[8px] sm:text-[10.5px] font-bold tracking-wider text-white uppercase shadow-sm transition-all hover:scale-[1.02] active:scale-95"
          >
            <WhatsAppIcon className="h-3 w-3 hidden sm:inline" />
            <span>BUY NOW</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function VideoPhoneModal({
  item,
  onClose,
}: {
  item: VideoInvitationItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[110] flex flex-col bg-[radial-gradient(ellipse_at_25%_20%,#f2f1ef_0%,#e6e5e2_55%,#dcdbd8_100%)] text-charcoal"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} iPhone video preview`}
    >
      {/* Top Studio Bar */}
      <header className="h-14 md:h-16 border-b border-charcoal/10 bg-[#faf6f0]/95 px-3 sm:px-6 flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-charcoal hover:bg-charcoal/5 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
          <span>Close</span>
        </button>

        <div className="min-w-0 text-center">
          <h3 className="font-serif text-base sm:text-xl font-medium text-charcoal truncate">
            {item.title}
          </h3>
          <p className="hidden sm:block text-[10px] font-bold tracking-wider uppercase text-terracotta">
            {item.occasion}
          </p>
        </div>

        <a
          href={waLink(videoBuyMessage(item))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#822433] hover:bg-[#6c1d29] px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-bold tracking-wide text-white shadow-sm transition-colors shrink-0"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span>Buy on WhatsApp</span>
        </a>
      </header>

      {/* Center iPhone 17 Pro Max (16.34 x 7.8 cm) Titanium Studio Mockup */}
      <div className="flex-1 flex flex-col items-center justify-center py-4 px-4 sm:py-6 sm:px-6 min-h-0">
        <div className="w-[min(350px,86vw,calc((100dvh-8.5rem)*780/1634))] sm:w-[min(378px,90vw,calc((100dvh-9rem)*780/1634))] mx-auto flex flex-col items-center">
          <div
            className="relative w-full aspect-[780/1634] rounded-[3rem] sm:rounded-[3.35rem] p-[3px] bg-[linear-gradient(145deg,#dad7d0_0%,#9b9890_22%,#cbc8c0_50%,#7d7a73_78%,#cfccc5_100%)]"
            style={{
              boxShadow:
                "22px 28px 55px rgba(0, 0, 0, 0.24), 8px 12px 22px rgba(0, 0, 0, 0.14), 0 1px 3px rgba(0, 0, 0, 0.12)",
            }}
          >
            {/* Side Hardware Buttons */}
            <div className="absolute -left-[3px] top-[88px] h-6 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
            <div className="absolute -left-[3px] top-[128px] h-11 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
            <div className="absolute -left-[3px] top-[182px] h-11 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
            <div className="absolute -right-[3px] top-[146px] h-16 w-[3px] rounded-r-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />

            {/* Inner Black Glass Bezel */}
            <div className="relative w-full h-full flex flex-col rounded-[2.85rem] sm:rounded-[3.2rem] p-[8px] sm:p-[9px] bg-[#0a0a0b] ring-1 ring-white/10">
              {/* Dynamic Island */}
              <div className="absolute top-3.5 sm:top-4 left-1/2 -translate-x-1/2 z-30 h-[20px] sm:h-[22px] w-[84px] sm:w-[92px] rounded-full bg-black flex items-center justify-end pr-2 shadow-[0_1px_2px_rgba(255,255,255,0.08)] pointer-events-none">
                <span className="h-2.5 w-2.5 rounded-full bg-[#131826] ring-1 ring-white/10 flex items-center justify-center">
                  <span className="h-1 w-1 rounded-full bg-[#3b66b0]/70" />
                </span>
              </div>

              {/* Screen Container */}
              <div
                className="relative w-full flex-1 min-h-0 rounded-[2.35rem] sm:rounded-[2.65rem] overflow-hidden bg-black flex items-center justify-center"
                style={{ transform: "translateZ(0)" }}
              >
                <video
                  key={item.videoUrl}
                  src={item.videoUrl}
                  poster={item.poster}
                  controls
                  autoPlay
                  playsInline
                  loop
                  preload="auto"
                  className="h-full w-full object-contain bg-black"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VideoInvitationsSection() {
  const [highlighted, setHighlighted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoInvitationItem | null>(null);

  useEffect(() => {
    const onHighlight = () => {
      setHighlighted(true);
      setTimeout(() => setHighlighted(false), 2000);
    };
    window.addEventListener("mehfill:highlight-videos", onHighlight);
    return () => window.removeEventListener("mehfill:highlight-videos", onHighlight);
  }, []);

  const marqueeVideos = [...VIDEO_INVITATIONS, ...VIDEO_INVITATIONS];

  return (
    <>
      <section
        id="video-invitations"
        className={`scroll-mt-24 relative py-14 sm:py-20 overflow-hidden bg-gradient-to-b from-[#f5efe6] via-[#faf6f0] to-[#fdf9f3] border-t hairline transition-all duration-500 ${highlighted ? "ring-2 ring-inset ring-[#822433]/60 shadow-[inset_0_0_60px_rgba(130,36,51,0.08)]" : ""
          }`}
      >
        <div className="relative mx-auto max-w-7xl px-3 sm:px-6 md:px-8">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 px-1 sm:px-0">
            <Reveal className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/5 border border-charcoal/10 px-3 py-1 text-[10.5px] font-bold tracking-[0.16em] uppercase text-terracotta mb-2.5">
                <Sparkles className="h-3 w-3" />
                <span>Digital Video Invitations</span>
              </div>
              <h2 className="font-serif font-normal text-2xl sm:text-4xl md:text-5xl text-[#2b2118] tracking-tight leading-tight">
                Cinematic WhatsApp <span className="italic text-terracotta-deep">Video Invites</span>
              </h2>
              <p className="mt-2 text-[13px] sm:text-[15px] text-charcoal/70 leading-relaxed max-w-xl">
                Digital wedding invitation websites ke saath ab aapko custom <strong>HD Video Invitations</strong> bhi milenge — music, couple names aur ceremony dates ke saath WhatsApp-ready MP4.
              </p>
            </Reveal>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e3d9cd] bg-white px-3.5 py-2 text-[11px] font-bold text-charcoal/75 hover:text-charcoal shadow-sm transition-all"
              >
                {paused ? (
                  <>
                    <Play className="h-3 w-3 text-[#822433] fill-[#822433]" />
                    <span>Resume Scroll</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 text-terracotta" />
                    <span>Tap to Pause</span>
                  </>
                )}
              </button>

              <a
                href={waLink("Hi Mehfill! I want to order a Digital Wedding Website + Video Invitation combo.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal hover:bg-espresso px-5 py-2.5 text-[12px] sm:text-[13px] font-semibold text-ivory shadow-sm transition-all"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
                <span>Request Custom Video</span>
              </a>
            </div>
          </div>
        </div>

        {/* Endless Repeating Video Marquee (Tap to Pause & Reveal Slide Controls) */}
        <div className="mt-7 sm:mt-10">
          <EndlessMarqueeTrack
            paused={paused}
            onTogglePause={() => setPaused((p) => !p)}
            fadeFromClass="from-[#f7f2ea]"
          >
            {marqueeVideos.map((item, i) => (
              <VideoCard key={`${item.id}-${i}`} item={item} onView={setActiveVideo} />
            ))}
          </EndlessMarqueeTrack>
        </div>
      </section>

      {activeVideo && (
        <VideoPhoneModal item={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </>
  );
}
