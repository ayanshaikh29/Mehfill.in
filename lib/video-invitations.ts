// Digital Video Invitations showcase data — all 7 optimized MP4s in public/videos/.

export interface VideoInvitationItem {
  id: string;
  title: string;
  occasion: string;
  tagline: string;
  duration: string;
  poster: string;
  videoUrl: string;
  badge?: "NEW" | "POPULAR" | "TRENDING" | "RECOMMENDED";
}

export const VIDEO_INVITATIONS: VideoInvitationItem[] = [
  {
    id: "vid-1",
    title: "Anwar & Safiya — Royal Nikah",
    occasion: "Muslim Wedding · Nikah",
    tagline: "Bismillah Calligraphy & Royal Gold",
    duration: "0:23",
    poster: "/videos/vid-1-poster.jpg",
    videoUrl: "/videos/vid-1.mp4",
    badge: "POPULAR",
  },
  {
    id: "vid-2",
    title: "Danish & Taiba — Grand Shaadi",
    occasion: "Nikah · Walima",
    tagline: "Cinematic Reveal & Floral Frames",
    duration: "0:30",
    poster: "/videos/vid-2-poster.jpg",
    videoUrl: "/videos/vid-2.mp4",
    badge: "NEW",
  },
  {
    id: "vid-4",
    title: "Ring Ceremony & Engagement",
    occasion: "Engagement · Roka",
    tagline: "Romantic Story & Save The Date",
    duration: "0:34",
    poster: "/videos/vid-4-poster.jpg",
    videoUrl: "/videos/vid-4.mp4",
    badge: "TRENDING",
  },
  {
    id: "vid-5",
    title: "Luxury Muslim Wedding Invite",
    occasion: "Nikah · Dawat · Walima",
    tagline: "Elegant Arches & Calligraphy",
    duration: "0:39",
    poster: "/videos/vid-5-poster.jpg",
    videoUrl: "/videos/vid-5.mp4",
    badge: "RECOMMENDED",
  },
  {
    id: "vid-3",
    title: "Danish & Taiba — Classic Edition",
    occasion: "Muslim Wedding",
    tagline: "Traditional Ivory & Gold Theme",
    duration: "0:23",
    poster: "/videos/vid-3-poster.jpg",
    videoUrl: "/videos/vid-3.mp4",
  },
  {
    id: "vid-7",
    title: "Grand Wedding Celebration",
    occasion: "Wedding · Shaadi",
    tagline: "Multi-Event WhatsApp Video Invite",
    duration: "0:30",
    poster: "/videos/vid-7-poster.jpg",
    videoUrl: "/videos/vid-7.mp4",
  },
  {
    id: "vid-6",
    title: "Save The Date — Royal Reel",
    occasion: "Save The Date · Teaser",
    tagline: "Short Cinematic Teaser Invite",
    duration: "0:11",
    poster: "/videos/vid-6-poster.jpg",
    videoUrl: "/videos/vid-6.mp4",
  },
  {
    id: "vid-8",
    title: "Emerald & Brown Illustrated Invite",
    occasion: "Wedding · Shaadi",
    tagline: "Illustrated Indian Wedding Video Invite",
    duration: "0:30",
    poster: "/videos/vid-8-poster.jpg",
    videoUrl: "/videos/vid-8.mp4",
  },
  {
    id: "vid-9",
    title: "Royal Wedding Highlight Reel",
    occasion: "Wedding · Shaadi",
    tagline: "Cinematic Vertical Video Invite",
    duration: "0:30",
    poster: "/videos/vid-9-poster.jpg",
    videoUrl: "/videos/vid-9.mp4",
  },
  {
    id: "vid-10",
    title: "Golden Celebration Invite",
    occasion: "Wedding · Reception",
    tagline: "Elegant WhatsApp Video Invite",
    duration: "0:30",
    poster: "/videos/vid-10-poster.jpg",
    videoUrl: "/videos/vid-10.mp4",
  },
  {
    id: "vid-11",
    title: "Floral Heritage Video Invite",
    occasion: "Wedding · Shaadi",
    tagline: "Modern Animated Wedding Reel",
    duration: "0:30",
    poster: "/videos/vid-11-poster.jpg",
    videoUrl: "/videos/vid-11.mp4",
  },
  {
    id: "vid-12",
    title: "Festive Nikah & Shaadi Reel",
    occasion: "Wedding · Nikah",
    tagline: "Premium Vertical Video Invite",
    duration: "0:30",
    poster: "/videos/vid-12-poster.jpg",
    videoUrl: "/videos/vid-12.mp4",
  },
];
