"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, Loader2, Sparkles } from "lucide-react";
import type { CatalogTemplate } from "@/lib/catalog";

export default function DemoPhoneViewer({
  template,
  allTemplates,
}: {
  template: CatalogTemplate;
  allTemplates: CatalogTemplate[];
}) {
  const router = useRouter();
  const [loadedSlug, setLoadedSlug] = useState<string | null>(null);
  const isLoaded = loadedSlug === template.slug;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoadedSlug(template.slug);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [template.slug]);

  // Load direct static HTML path so there is zero rewrite/redirect overhead
  const demoSrc = template.demoUrl
    ? `${template.demoUrl.replace(/\/$/, "")}/index.html`
    : "/site-9/index.html";

  return (
    <div className="min-h-[100dvh] bg-[#f7f2ea] text-charcoal flex flex-col">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-40 h-14 md:h-16 border-b border-charcoal/10 bg-[#faf6f0]/95 px-3 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:bg-charcoal/5 transition-colors shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">All Designs</span>
          </Link>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-base sm:text-xl font-medium text-charcoal truncate">
                {template.name}
              </h1>
              <span className="hidden md:inline-block rounded-full bg-terracotta/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase text-terracotta shrink-0">
                {template.occasion}
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Template Switcher */}
        <div className="hidden lg:flex items-center gap-2">
          <label htmlFor="demo-switcher" className="text-[11px] font-bold tracking-wider uppercase text-charcoal/50">
            Switch Demo:
          </label>
          <select
            id="demo-switcher"
            value={template.slug}
            onChange={(e) => router.push(`/demo/${e.target.value}`)}
            className="rounded-full border border-charcoal/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-charcoal focus:outline-none focus:border-terracotta cursor-pointer"
          >
            {allTemplates.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name} ({t.occasion})
              </option>
            ))}
          </select>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={demoSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-charcoal/80 hover:text-charcoal hover:bg-charcoal/5 transition-colors"
            title="Open fullscreen in new tab"
          >
            <span>Fullscreen</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <Link
            href={`/dashboard?template=${encodeURIComponent(template.slug)}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#822433] hover:bg-[#6c1d29] px-5 py-2 text-xs font-bold tracking-wide text-white shadow-sm transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-champagne-light" />
            <span>Buy Now · ₹{template.price?.toLocaleString("en-IN") || "999"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Main Viewer Area — Clean Minimalist Studio Surface */}
      <main className="flex-1 flex flex-col items-center justify-center pt-5 pb-20 px-4 sm:py-8 sm:px-6 bg-[radial-gradient(ellipse_at_25%_20%,#f2f1ef_0%,#e6e5e2_55%,#dcdbd8_100%)]">
        {/* Realistic iPhone 17 Pro Max (16.34 x 7.8 cm) Natural Titanium Mockup */}
        <div className="w-[min(350px,86vw,calc((100dvh-8rem)*780/1634))] sm:w-[min(378px,90vw,calc((100dvh-8.5rem)*780/1634))] mx-auto flex flex-col items-center">
          {/* Outer Titanium Metallic Chassis + Studio Directional Drop Shadow */}
          <div
            className="relative w-full aspect-[780/1634] rounded-[3rem] sm:rounded-[3.35rem] p-[3px] bg-[linear-gradient(145deg,#dad7d0_0%,#9b9890_22%,#cbc8c0_50%,#7d7a73_78%,#cfccc5_100%)]"
            style={{
              boxShadow:
                "22px 28px 55px rgba(0, 0, 0, 0.24), 8px 12px 22px rgba(0, 0, 0, 0.14), 0 1px 3px rgba(0, 0, 0, 0.12)",
            }}
          >
            {/* Left Side Titanium Hardware Buttons (Action + Volume Up/Down) */}
            <div className="absolute -left-[3px] top-[88px] h-6 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
            <div className="absolute -left-[3px] top-[128px] h-11 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
            <div className="absolute -left-[3px] top-[182px] h-11 w-[3px] rounded-l-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />
            {/* Right Side Power Button */}
            <div className="absolute -right-[3px] top-[146px] h-16 w-[3px] rounded-r-sm bg-gradient-to-b from-[#c8c5bd] to-[#8a8780] pointer-events-none" />

            {/* Inner Slim Black Glass Bezel */}
            <div className="relative w-full h-full flex flex-col rounded-[2.85rem] sm:rounded-[3.2rem] p-[8px] sm:p-[9px] bg-[#0a0a0b] ring-1 ring-white/10">
              {/* Dynamic Island with Subtle Camera Lens */}
              <div className="absolute top-3.5 sm:top-4 left-1/2 -translate-x-1/2 z-30 h-[20px] sm:h-[22px] w-[84px] sm:w-[92px] rounded-full bg-black flex items-center justify-end pr-2 shadow-[0_1px_2px_rgba(255,255,255,0.08)] pointer-events-none">
                <span className="h-2.5 w-2.5 rounded-full bg-[#131826] ring-1 ring-white/10 flex items-center justify-center">
                  <span className="h-1 w-1 rounded-full bg-[#3b66b0]/70" />
                </span>
              </div>

              {/* Screen Container */}
              <div
                className="relative w-full flex-1 min-h-0 rounded-[2.35rem] sm:rounded-[2.65rem] overflow-hidden bg-[#0c0a09]"
                style={{ transform: "translateZ(0)" }}
              >
                {/* Lightweight Loading State */}
                {!isLoaded && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#faf6f0] text-charcoal">
                    <Loader2 className="h-7 w-7 animate-spin text-terracotta mb-3" />
                    <p className="font-serif text-lg">Loading {template.name}…</p>
                    <p className="mt-1 text-xs text-charcoal/50">Interactive live invitation</p>
                  </div>
                )}

                {/* Live Invitation Iframe — no heavy blur/filters on top for zero lag */}
                <iframe
                  key={demoSrc}
                  src={demoSrc}
                  title={`${template.name} — Live Invitation Demo`}
                  onLoad={() => setLoadedSlug(template.slug)}
                  className="w-full h-full border-0 bg-white block"
                  loading="eager"
                  allow="autoplay; fullscreen"
                />
              </div>

              {/* Bottom Home Indicator */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 h-1 w-24 rounded-full bg-white/35 pointer-events-none" />
            </div>
          </div>

          <p className="mt-4 text-[10.5px] sm:text-[11px] font-medium tracking-wider uppercase text-charcoal/45 text-center">
            Interactive Live Demo • Scroll &amp; tap inside the phone
          </p>
        </div>
      </main>

      {/* Mobile Bottom Sticky Navbar with Buy Now */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 border-t border-charcoal/10 bg-[#faf6f0]/95 backdrop-blur-md px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_-8px_24px_rgba(28,25,23,0.08)]">
        <div className="min-w-0">
          <p className="font-serif text-sm font-semibold text-charcoal truncate">{template.name}</p>
          <p className="text-[11px] font-semibold text-charcoal/60">
            ₹{template.price?.toLocaleString("en-IN") || "999"} · Instant Customize
          </p>
        </div>
        <Link
          href={`/dashboard?template=${encodeURIComponent(template.slug)}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#822433] hover:bg-[#6c1d29] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-sm transition-colors shrink-0"
        >
          <Sparkles className="h-3.5 w-3.5 text-champagne-light" />
          <span>Buy Now</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
