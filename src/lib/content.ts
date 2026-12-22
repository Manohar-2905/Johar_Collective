export const contactInfo = {
  email: "joharcollective@gmail.com",
  instagramHandle: "joharcollective",
  instagramUrl: "https://instagram.com/joharcollective",
  phoneDisplay: "62090 35996",
  phoneHref: "tel:+916209035996",
  whatsappUrl: "https://wa.me/916209035996?text=Hi%20Johar%20Collective%2C%20I%27d%20like%20to%20connect%20regarding%20a%20collaboration.",
} as const;

export const creators = [
  { name: "Lifestyle & culture", category: "Stories with a local soul", image: "/images/creator-1.jpg", description: "A space for your first exclusive creator. Add their name, approved portrait, specialties and social profile here." },
  { name: "Food & discovery", category: "The places worth talking about", image: "/images/creator-2.jpg", description: "A space for your second exclusive creator. Showcase their local discoveries, food content and brand collaborations here." },
  { name: "Fashion & expression", category: "A point of view of their own", image: "/images/creator-3.jpg", description: "A space for your third exclusive creator. Add their individual style, content formats and verified social links here." },
];
export const services = [
  { title: "Influencer marketing", text: "The right people. A story that fits. Creator partnerships that bring your brand into Jharkhand’s everyday conversations.", tags: "Creator matchmaking / Campaign strategy / Content coordination" },
  { title: "Brand promotions & reels", text: "From a new store to a new menu, turn what you do into content people want to watch, save and share.", tags: "Instagram reels / Store visits / Product storytelling" },
  { title: "Events & experiences", text: "Bring people together around your brand. We coordinate creator appearances, launches and on-ground experiences.", tags: "Mall activations / Launch events / Creator meetups" },
  { title: "Press & publications", text: "Give your story a wider stage with press coordination, publication outreach and thoughtful brand storytelling.", tags: "Press coordination / Editorial storytelling / Publication outreach" },
];


export type CreatorReel = {
  id: string;
  title: string;
  category: string;
  poster: string;
  src: string | null;
  captions?: string;
  transcript?: string;
};
// Add approved MP4/WebM paths (for example /videos/lifestyle.mp4) to activate playback.
export const creatorReels: CreatorReel[] = [
  { id: "lifestyle", title: "A little local. A lot of personality.", category: "Lifestyle & culture", poster: "/images/creator-1.jpg", src: null },
  { id: "discovery", title: "Your next favourite find.", category: "Food & discovery", poster: "/images/creator-2.jpg", src: null },
  { id: "expression", title: "Made to stop the scroll.", category: "Fashion & expression", poster: "/images/creator-3.jpg", src: null },
];
export type GalleryMoment = { id: string; title: string; category: "Events" | "Behind the scenes"; image: string; alt: string; sample: boolean };
export const galleryMoments: GalleryMoment[] = [
  { id: "together", title: "Good people. Great energy.", category: "Events", image: "/images/event.jpg", alt: "Sample event table with flowers and warm lighting", sample: true },
  { id: "live", title: "The room comes alive.", category: "Events", image: "/images/event-stage.jpg", alt: "Sample live event with a crowd and stage lights", sample: true },
  { id: "backstage", title: "Before the big moment.", category: "Behind the scenes", image: "/images/event-crowd.jpg", alt: "Sample microphone and live performance setup", sample: true },
];
