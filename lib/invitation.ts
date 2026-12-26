// Invitation content model — the single source of truth stored as
// JSONB on invitations.content. Every template renders from this shape.

import { isValidCalendarDate } from "./templates/date-format";

export interface InvitationEvent {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM (24h)
  venue: string;
  address?: string;
  mapsUrl?: string;
  description?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption?: string;
  category?: string;
}

export interface LoveStoryMilestone {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  description: string;
  imageUrl?: string;
}

export interface InvitationRsvp {
  enabled: boolean;
  contactName?: string;
  contactPhone?: string;
  deadline?: string;
  message?: string;
  guestOptions?: string[];
}

export interface InvitationContent {
  brideName: string;
  groomName: string;
  bridePhoto?: string;
  groomPhoto?: string;
  brideParents?: string;
  groomParents?: string;
  brideBio?: string;
  groomBio?: string;
  initials?: string;
  familyNames?: string;
  message?: string;
  intro?: string;
  weddingDate: string; // YYYY-MM-DD
  startTime?: string;
  endTime?: string;
  venueName: string;
  venueAddress: string;
  mapsUrl?: string;
  events: InvitationEvent[];
  gallery: string[];
  galleryItems?: GalleryItem[];
  /** Customer-selected/uploaded background music (storage URL). Empty = template default. */
  musicUrl?: string;
  rsvp: InvitationRsvp;
  /** Love story milestones - optional cards in the invitation */
  loveStory?: LoveStoryMilestone[];
  /** Whether to use the original template's demo/replaceable photos when the customer hasn't uploaded their own. Defaults to false. */
  useTemplateImages?: boolean;
}

export type InvitationStatus =
  | "draft"
  | "published"
  | "suspended"
  | "deleted";

export interface InvitationRecord {
  id: string;
  user_id: string;
  order_id: number | null;
  template_slug: string;
  package: "basic" | "premium";
  slug: string | null;
  status: InvitationStatus;
  content: InvitationContent;
  theme: Record<string, string>;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  isPaid?: boolean;
}

/** Validate that a user-supplied URL uses http: or https: only (blocks javascript:, data:, etc.). */
export function isSafeHttpUrl(raw?: string): boolean {
  if (!raw || typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function defaultContent(templateSlug?: string): InvitationContent {
  const isSite9 = templateSlug === "royal-floral-garden";
  return {
    brideName: "",
    groomName: "",
    bridePhoto: "",
    groomPhoto: "",
    brideParents: "",
    groomParents: "",
    brideBio: "",
    groomBio: "",
    initials: "",
    familyNames: "",
    message:
      "With the blessings of our families, we invite you to share in our joy as we begin our forever.",
    intro: "",
    weddingDate: "",
    startTime: "",
    endTime: "",
    venueName: "",
    venueAddress: "",
    mapsUrl: "",
    events: isSite9
      ? []
      : [
          {
            id: crypto.randomUUID(),
            name: "Wedding Ceremony",
            date: "",
            time: "",
            venue: "",
          },
        ],
    gallery: [],
    galleryItems: [],
    musicUrl: "",
    rsvp: {
      enabled: true,
      contactName: "",
      contactPhone: "",
      message: "Kindly confirm your presence before the celebrations begin.",
      guestOptions: ["1", "2", "3", "4", "5+"],
    },
    loveStory: [],
    useTemplateImages: false,
  };
}

export function newMilestone(): LoveStoryMilestone {
  return {
    id: crypto.randomUUID(),
    title: "",
    date: "",
    description: "",
    imageUrl: "",
  };
}

/** Shape check only — used for draft saves so customers can progress step-by-step. */
export function isContentShaped(c: unknown): c is InvitationContent {
  if (!c || typeof c !== "object") return false;
  const o = c as Record<string, unknown>;
  return (
    typeof o.brideName === "string" &&
    typeof o.groomName === "string" &&
    typeof o.weddingDate === "string" &&
    typeof o.venueName === "string" &&
    Array.isArray(o.events)
  );
}

/** Strict check — required before publishing (names, date and venue must be set). */
export function isValidContent(c: unknown): c is InvitationContent {
  if (!isContentShaped(c)) return false;
  return c.weddingDate.length > 0;
}

/** Every field a published invitation MUST have. Most templates display the
 *  start time and the full address, so both are mandatory there.
 *  royal-floral-garden (site-9) hides optional fields cleanly, so only couple
 *  names and wedding date are required for publish. Returns the list of
 *  human-readable problems; empty array = publishable. */
export function validateForPublish(c: InvitationContent, templateSlug?: string): string[] {
  const problems: string[] = [];
  if (!c.brideName?.trim()) problems.push("bride name");
  if (!c.groomName?.trim()) problems.push("groom name");
  if (!isValidCalendarDate(c.weddingDate)) problems.push("wedding date");
  if (templateSlug !== "royal-floral-garden") {
    if (!c.startTime || !/^\d{1,2}:\d{2}$/.test(c.startTime)) problems.push("start time");
    if (!c.venueName?.trim()) problems.push("venue name");
    if (!c.venueAddress?.trim()) problems.push("venue address");
  }
  return problems;
}

export function newEvent(): InvitationEvent {
  return {
    id: crypto.randomUUID(),
    name: "",
    date: "",
    time: "",
    venue: "",
  };
}

/** Ceremony names that count as the main wedding event. */
const WEDDING_EVENT_PATTERN =
  /\b(wedding|nikah|nikkah|vivaah|vivah|shaadi|shadi|marriage|pheras)\b/i;

const PRIMARY_EVENT_NAME = "Wedding Ceremony";

/**
 * The Date & Time and Venue sections are the single source of truth for the
 * main celebration, so the ceremony list must always carry a matching wedding
 * event (on every template). This fills a recognised wedding ceremony (or
 * creates one) from the saved date, start time, venue and address, leaving
 * everything the customer has not entered untouched.
 */
export function withPrimaryWeddingEvent(content: InvitationContent): InvitationContent {
  const date = (content.weddingDate || "").trim();
  const time = (content.startTime || "").trim();
  const venue = (content.venueName || "").trim();
  const address = (content.venueAddress || "").trim();
  const mapsUrl = (content.mapsUrl || "").trim();

  // Nothing entered in the primary sections yet — leave events untouched.
  if (!date && !time && !venue && !address && !mapsUrl) return content;

  const events = Array.isArray(content.events) ? [...content.events] : [];

  let index = events.findIndex((e) => e && WEDDING_EVENT_PATTERN.test(e.name || ""));
  // Reuse a blank ceremony slot before creating a new one.
  if (index === -1) {
    index = events.findIndex((e) => e && !String(e.name || "").trim());
  }

  if (index === -1) {
    // The new wedding ceremony becomes the primary event (cover card).
    events.unshift({
      id: crypto.randomUUID(),
      name: PRIMARY_EVENT_NAME,
      date,
      time,
      venue,
      address,
      mapsUrl,
    });
    return { ...content, events };
  }

  const current = events[index];
  events[index] = {
    ...current,
    name: (current.name || "").trim() || PRIMARY_EVENT_NAME,
    date: date || current.date,
    time: time || current.time,
    venue: venue || current.venue,
    address: address || current.address,
    mapsUrl: mapsUrl || current.mapsUrl,
  };
  return { ...content, events };
}

export function publicUrl(slug: string) {
  return `https://mehfill.in/i/${slug}`;
}

const RESERVED_SLUGS = new Set([
  "admin", "api", "dashboard", "demos", "login", "checkout", "about",
  "contact", "privacy-policy", "terms-and-conditions", "refund-policy",
  "cookie-policy", "studio", "site-1", "site-2", "site-3", "site-4",
  "site-5", "site-6", "site-7", "site-8", "site-9", "i", "static", "assets",
]);

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export function generateSlug(
  bride: string,
  groom: string,
  existing: Set<string> | string[]
): string {
  const taken = existing instanceof Set ? existing : new Set(existing);
  const base =
    slugify(`${bride}-${groom}`) ||
    `invite-${Date.now().toString(36)}`;
  let candidate = base;
  let n = 2;
  while (RESERVED_SLUGS.has(candidate) || taken.has(candidate)) {
    candidate = `${base}-${n++}`;
  }
  return candidate;
}

/** Provisional slug used at invitation creation (before couple names are known).
 *  Never derived from the account email/username — publish replaces it with
 *  `bride-groom`. Matches /^invite-/ so publish can detect and regenerate. */
export function provisionalSlug(existing: Set<string> | string[]): string {
  const taken = existing instanceof Set ? existing : new Set(existing);
  let candidate = `invite-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  while (RESERVED_SLUGS.has(candidate) || taken.has(candidate)) {
    candidate = `invite-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  }
  return candidate;
}

/** True when the slug is still a placeholder (never personalised from couple names). */
export function isProvisionalSlug(slug: string | null | undefined): boolean {
  if (!slug) return true;
  return /^invite(-|$)/.test(slug) || /^invite-[a-z0-9]+$/.test(slug);
}

export function formatDateLong(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatTime12(t?: string): string {
  if (!t) return "";
  const [hRaw, m] = t.split(":");
  let h = Number(hRaw);
  if (Number.isNaN(h)) return t;
  const suffix = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${m || "00"} ${suffix}`;
}
