// Purchasable invitation templates. Each entry declares the renderer
// variant, theme palette and which editable fields the Basic editor
// exposes for that design. Static showcase demos (site-1..7) stay on
// /demos as inspiration; these are the product templates.

export type RendererVariant = "royal" | "botanical" | "ivory" | "emerald";

export interface TemplateFieldFlags {
  names: boolean;
  familyNames: boolean;
  message: boolean;
  date: boolean;
  events: boolean;
  venue: boolean;
  maps: boolean;
  gallery: boolean;
  rsvp: boolean;
  music: boolean;
}

export interface CatalogTemplate {
  slug: string;
  name: string;
  occasion: string;
  tagline: string;
  description: string;
  image: string;
  variant: RendererVariant;
  palette: { bg: string; ink: string; accent: string; muted: string };
  coverImage: string;
  fields: TemplateFieldFlags;
  demoUrl?: string;
  badge?: "Recommended" | "Latest" | "Trending" | "Popular";
  price?: number;
}

const ALL_FIELDS: TemplateFieldFlags = {
  names: true,
  familyNames: true,
  message: true,
  date: true,
  events: true,
  venue: true,
  maps: true,
  gallery: true,
  rsvp: true,
  music: false,
};

export const CATALOG: CatalogTemplate[] = [
  {
    slug: "minimalist-ivory-union",
    name: "Minimalist Ivory Union",
    occasion: "All Religions · Wedding",
    tagline: "Ivory Silk, Faceless Art & Pull-to-Reveal Date",
    description:
      "A clean, minimalist animated Indian wedding invitation designed for all faiths — featuring faceless couple illustration, pull-the-ribbon date reveal, live countdown, events, Google Maps and RSVP.",
    image: "/site-10/cover-v2.jpg",
    variant: "ivory",
    palette: { bg: "#FAF6F0", ink: "#24201C", accent: "#C5A059", muted: "#F3ECE1" },
    coverImage: "/site-10/cover-v2.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-10",
    badge: "Latest",
    price: 999,
  },
  {
    slug: "royal-floral-garden",
    name: "Royal Floral Garden",
    occasion: "Royal Wedding · Vivah",
    tagline: "Emerald Palace Door & Royal Gold",
    description:
      "A majestic royal Indian wedding invitation featuring full-screen Jaipur Mandap, cascading floral garland torans, hanging golden lanterns, falling rose petals, romantic story milestones, interactive scratch card, countdown and live RSVP.",
    image: "/site-9/cover.jpg",
    variant: "emerald",
    palette: { bg: "#FFF7E9", ink: "#075E50", accent: "#C49A48", muted: "#E85C83" },
    coverImage: "/site-9/cover.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-9",
    badge: "Latest",
    price: 999,
  },
  {
    slug: "luxury-ivory-reception",
    name: "Luxury Ivory Reception",
    occasion: "Wedding · Reception",
    tagline: "Champagne Gold & Letter Reveal",
    description:
      "A couture wedding reception invitation with an animated luxury envelope letter reveal, floral corner accents, romantic timeline, interactive gallery and live WhatsApp RSVP.",
    image: "/site-8/cover.jpg",
    variant: "ivory",
    palette: { bg: "#F8F3EA", ink: "#30251F", accent: "#C6A46A", muted: "#EAD5CC" },
    coverImage: "/images/hero/hero_wedding.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-8",
    badge: "Recommended",
    price: 999,
  },
  {
    slug: "royal-marigold",
    name: "Royal Marigold",
    occasion: "Wedding",
    tagline: "Deep Maroon & Antique Gold Grandeur",
    description:
      "A regal mandap-inspired design with rich maroon, gold accents and a cinematic tap-to-open reveal — perfect for traditional Indian weddings.",
    image: "/site-7/cover.jpg",
    variant: "royal",
    palette: { bg: "#2A0F0F", ink: "#FFF4E2", accent: "#C9A86A", muted: "#F4E4C8" },
    coverImage: "/images/hero/cinematic_banner.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-7",
    badge: "Recommended",
    price: 999,
  },
  {
    slug: "rose-royale",
    name: "Rose Royale",
    occasion: "Wedding · Shaadi",
    tagline: "Sunset Pinks with Royal Gold",
    description:
      "Blush-rose and deep wine tones with golden flourishes and a grand reveal — a royal wedding told at sunset.",
    image: "/demos/aariz-zoya-cover.jpg",
    variant: "royal",
    palette: { bg: "#3B0A0A", ink: "#FDF9F3", accent: "#C9A86A", muted: "#F2DCD4" },
    coverImage: "/images/hero/hero_wedding.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-2",
    badge: "Trending",
    price: 999,
  },
  {
    slug: "nikah-emerald",
    name: "Nikah Emerald",
    occasion: "Nikah · Wedding",
    tagline: "Emerald Green Bilingual Elegance",
    description:
      "Deep emerald and gold with refined Arabic-inspired ornamentation — crafted for Nikah and Muslim wedding celebrations.",
    image: "/demos/site-1-cover.png",
    variant: "royal",
    palette: { bg: "#0C3B2E", ink: "#FDF9F3", accent: "#C9A86A", muted: "#E8D5A8" },
    coverImage: "/images/hero/cinematic_banner.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-1",
    badge: "Popular",
    price: 999,
  },
  {
    slug: "blush-garden",
    name: "Blush Garden",
    occasion: "Wedding",
    tagline: "Ivory & Champagne Romantic Florals",
    description:
      "Soft ivory, champagne and blush florals with a gentle cinematic opening — a romantic garden celebration.",
    image: "/site-6/cover.jpg",
    variant: "botanical",
    palette: { bg: "#FFF9F0", ink: "#44352D", accent: "#C6A15B", muted: "#F3E6D8" },
    coverImage: "/images/hero/hero_wedding.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-6",
    badge: "Trending",
    price: 999,
  },
  {
    slug: "ivory-editorial",
    name: "Ivory Editorial",
    occasion: "Wedding · Reception",
    tagline: "Minimalist Luxury, Magazine-Style",
    description:
      "Ivory editorial luxury with refined typography and airy layouts — a modern reception invitation that feels like a couture lookbook.",
    image: "/site-5/opening-poster.jpg",
    variant: "ivory",
    palette: { bg: "#EFE9DD", ink: "#24211D", accent: "#B89B63", muted: "#D9CFBC" },
    coverImage: "/images/occasions/engagements.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-5",
    badge: "Recommended",
    price: 999,
  },
  {
    slug: "botanical-sage",
    name: "Botanical Sage",
    occasion: "Wedding",
    tagline: "Sage-Green Garden Luxury",
    description:
      "Fresh sage greens and warm gold with soft floral accents — a botanical garden wedding told with quiet luxury.",
    image: "/demos/site-3-cover.png",
    variant: "botanical",
    palette: { bg: "#303A29", ink: "#FFFDF7", accent: "#C7A75B", muted: "#E4E8D8" },
    coverImage: "/images/occasions/haldi_mehndi.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-3",
    price: 999,
  },
  {
    slug: "midnight-gold",
    name: "Midnight Gold",
    occasion: "Wedding · Sangeet",
    tagline: "Charcoal, Champagne & Bold Type",
    description:
      "Charcoal night tones with champagne gold and bold editorial type — a sangeet or evening reception that feels like a premiere.",
    image: "/demos/site-4-cover.jpeg",
    variant: "ivory",
    palette: { bg: "#111110", ink: "#F5F0E6", accent: "#C9A86A", muted: "#2A2A28" },
    coverImage: "/images/occasions/parties.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-4",
    price: 999,
  },
  {
    slug: "emerald-nikah-walima",
    name: "Emerald Nikah & Walima",
    occasion: "Nikah · Walima",
    tagline: "Emerald Arch, Bismillah & Pull-to-Reveal",
    description:
      "A luxury English Muslim Nikah & Walima invitation with emerald & antique gold Islamic arches, Bismillah cover gate, golden scroll Pull-to-Reveal date, live countdown, Google Maps venue and RSVP.",
    image: "/site-11/cover-v2.jpg",
    variant: "royal",
    palette: { bg: "#FAF6EE", ink: "#092C22", accent: "#C8A252", muted: "#0F4334" },
    coverImage: "/site-11/cover-v2.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-11",
    badge: "Latest",
    price: 999,
  },
  {
    slug: "kesar-mahal-heritage",
    name: "Kesar Mahal Heritage",
    occasion: "Wedding · Royal",
    tagline: "Double-Door Tapestry & Illustrated Rituals",
    description:
      "A bespoke heritage wedding invitation featuring double-door opening reveal, royal plum & antique gold tapestry, custom illustrated ceremony icons (Mehendi, Sangeet, Haldi, Mandap), calendar export, venue map, countdown and RSVP.",
    image: "/site-12/cover-v2.jpg",
    variant: "royal",
    palette: { bg: "#F7F1E5", ink: "#2A1E1A", accent: "#C5A162", muted: "#5B1926" },
    coverImage: "/site-12/cover-v2.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-12",
    badge: "Latest",
    price: 999,
  },
  {
    slug: "nikah-heritage",
    name: "Nikah Heritage",
    occasion: "Nikah · Walima",
    tagline: "Emerald Double-Door & Surah Ar-Rum",
    description:
      "A refined Islamic Nikah invitation featuring royal emerald & gold double-door opening, Bismillah & Surah Ar-Rum verse, illustrated Mehendi/Nikah/Walima icons, calendar export, venue map, countdown and RSVP.",
    image: "/site-13/cover-v2.jpg",
    variant: "royal",
    palette: { bg: "#FAF6EE", ink: "#1C2420", accent: "#C8A252", muted: "#123D32" },
    coverImage: "/site-13/cover-v2.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-13",
    badge: "Latest",
    price: 999,
  },
  {
    slug: "marathi-rajwada-lagna",
    name: "Marathi Rajwada Lagna",
    occasion: "Marathi · Wedding",
    tagline: "Ganpati Vandana & Wada Heritage Motion",
    description:
      "A cinematic Marathi Shubh Vivah invitation featuring Shree Ganeshay Namah seal opening, flower shower blessing counter, traditional Wada artwork, Haldi/Sangeet/Lagna icons, venue map, countdown and RSVP.",
    image: "/site-14/cover-v2.jpg",
    variant: "royal",
    palette: { bg: "#FBF4E6", ink: "#2A121C", accent: "#E0A83A", muted: "#290916" },
    coverImage: "/site-14/cover-v2.jpg",
    fields: { ...ALL_FIELDS, music: true },
    demoUrl: "/site-14",
    badge: "Latest",
    price: 999,
  },
];

export function getCatalogTemplate(slug: string): CatalogTemplate | undefined {
  return CATALOG.find((t) => t.slug === slug);
}
