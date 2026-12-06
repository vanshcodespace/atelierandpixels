export type ServiceId =
  | "wedding"
  | "birthday"
  | "business"
  | "personal"
  | "events"
  | "custom";

export type PortfolioCategory =
  | "All"
  | "Wedding"
  | "Birthday"
  | "Business"
  | "Personal"
  | "Events";

export type LiveProjectDiscipline =
  | "Wedding Invitation Website"
  | "Personalised Birthday Website"
  | "Business Website"
  | "Landing Page"
  | "Personal Portfolio"
  | "Custom Project";

export interface LiveProject {
  id: string;
  number: string;
  title: string;
  category: LiveProjectDiscipline;
  url: string;
  domainLabel: string;
  screenshot: string;
  screenshotAlt: string;
  description: string;
  features?: string[];
  inquiryType: string;
  themeTone: "light" | "dark";
}

export const LIVE_PROJECTS: LiveProject[] = [
  {
    id: "the-wedding-edit",
    number: "01",
    title: "THE WEDDING EDIT",
    category: "Wedding Invitation Website",
    url: "https://weddinginvitation-bice.vercel.app/",
    domainLabel: "weddinginvitation-bice.vercel.app",
    screenshot: "/images/project-wedding-edit.png",
    screenshotAlt:
      "The Wedding Edit interactive digital wedding invitation opening screen",
    description:
      "An elegant and interactive digital wedding invitation designed to make every celebration memorable.",
    features: [
      "Interactive invitation opening",
      "Scratch-to-reveal experience",
      "Wedding countdown",
      "Event schedule and timeline",
      "Venue details and directions",
      "RSVP information",
    ],
    inquiryType: "Wedding Website",
    themeTone: "light",
  },
];

export interface ServiceItem {
  id: ServiceId;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  accentNumber: string;
}

export interface ConceptProject {
  slug: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  label: "Concept Project";
  tagline: string;
  description: string;
  palette: [string, string, string];
  highlights: string[];
  year: string;
}

export const BRAND = {
  name: "Atelier & Pixels",
  tagline: "Every idea deserves its own website.",
  email: "hello@atelierandpixels.com",
  whatsappNumber: "+919876543210",
  whatsappDisplay: "+91 98765 43210",
  whatsappUrl:
    "https://wa.me/919876543210?text=Hello%20Atelier%20%26%20Pixels!%20I%20have%20a%20website%20idea%20I%E2%80%99d%20love%20to%20discuss.",
  instagramHandle: "@atelierandpixels",
  instagramUrl: "https://instagram.com/atelierandpixels",
  location: "Independent Digital Design Studio — Working Worldwide",
};

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Our Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "wedding",
    accentNumber: "01",
    title: "Wedding Websites",
    subtitle: "For Celebrations Worth Remembering",
    description:
      "Bespoke digital wedding suites crafted to welcome guests effortlessly and honour the atmosphere of your celebration.",
    features: [
      "Digital wedding invitations",
      "RSVP forms",
      "Event schedules",
      "Venue and location details",
      "Countdown timers",
    ],
  },
  {
    id: "birthday",
    accentNumber: "02",
    title: "Birthday Websites",
    subtitle: "For Milestones & Cherished Keepsakes",
    description:
      "Thoughtful, joyful digital spaces designed around someone special—combining memory galleries, music, and interactive guest notes.",
    features: [
      "Personalised birthday experiences",
      "Photo galleries",
      "Interactive messages",
      "Animations and music",
    ],
  },
  {
    id: "business",
    accentNumber: "03",
    title: "Business Websites",
    subtitle: "For Brands Building Distinction",
    description:
      "Conversion-focused yet refined digital flagships for emerging brands, studios, and service businesses seeking credibility.",
    features: [
      "Business landing pages",
      "Company websites",
      "Service websites",
      "Lead generation pages",
    ],
  },
  {
    id: "personal",
    accentNumber: "04",
    title: "Personal Websites",
    subtitle: "For Creators, Founders & Thinkers",
    description:
      "Quietly confident personal spaces that present your story, body of work, and credentials with editorial clarity.",
    features: [
      "Personal portfolios",
      "Resume websites",
      "Personal branding",
    ],
  },
  {
    id: "events",
    accentNumber: "05",
    title: "Event Websites",
    subtitle: "For Gatherings, Launches & Salons",
    description:
      "Inviting event hubs with seamless guest registration, curated agendas, and clear hospitality details from first click to arrival.",
    features: [
      "Event invitations",
      "Registration forms",
      "Event information pages",
    ],
  },
  {
    id: "custom",
    accentNumber: "06",
    title: "Custom Websites",
    subtitle: "For Ideas Without a Template",
    description:
      "Have an unconventional concept, interactive story, or bespoke digital product? We design and engineer it from a blank canvas.",
    features: [
      "Unique ideas",
      "Custom functionality",
      "Tailor-made digital experiences",
    ],
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Business",
  "Wedding",
  "Personal",
  "Events",
  "Birthday",
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    slug: "maison-solenne-atelier",
    title: "Maison Solenne — Ceramic & Interior Studio",
    category: "Business",
    label: "Concept Project",
    tagline: "Editorial flagship & private commission portal for an artisanal studio.",
    description:
      "An architectural brand showcase featuring tactile product storytelling, collection filtering, and an interactive trade inquiry experience.",
    palette: ["#F5EFE8", "#720D20", "#29251F"],
    highlights: [
      "Brand Storytelling",
      "Collection Showcase",
      "Lead Capture Flow",
    ],
    year: "Concept 2026",
  },
  {
    slug: "elena-and-julian-tuscany",
    title: "Elena & Julian — Three-Day Celebration",
    category: "Wedding",
    label: "Concept Project",
    tagline: "Destination wedding invitation suite with live countdown and RSVP.",
    description:
      "A refined digital invitation featuring weekend itinerary tabs, travel & dress-code guidance, a live countdown, and an interactive RSVP card.",
    palette: ["#F5EFE8", "#A64D5D", "#720D20"],
    highlights: [
      "Interactive RSVP",
      "Weekend Schedule",
      "Countdown Timer",
    ],
    year: "Concept 2026",
  },
  {
    slug: "nadia-khoury-portfolio",
    title: "Nadia Khoury — Visual Director Portfolio",
    category: "Personal",
    label: "Concept Project",
    tagline: "Minimalist editorial portfolio and interactive curriculum vitae.",
    description:
      "Designed for an independent art director, highlighting selected exhibitions, downloadable CV details, and direct studio booking.",
    palette: ["#29251F", "#F5EFE8", "#D8B5B5"],
    highlights: [
      "Selected Works Index",
      "Editorial Biography",
      "Direct Booking",
    ],
    year: "Concept 2026",
  },
  {
    slug: "nocturne-design-salon",
    title: "Nocturne Salon — Autumn Design Gathering",
    category: "Events",
    label: "Concept Project",
    tagline: "Curated evening symposium page with seat reservation and speakers.",
    description:
      "An atmospheric event experience built for an intimate 80-seat creative salon with live pass selection, speaker lineup, and venue map.",
    palette: ["#29251F", "#720D20", "#F5EFE8"],
    highlights: [
      "Guest Registration",
      "Speaker Lineup",
      "Evening Agenda",
    ],
    year: "Concept 2026",
  },
  {
    slug: "thirty-years-of-maya",
    title: "Chapter Thirty — A Keepsake for Maya",
    category: "Birthday",
    label: "Concept Project",
    tagline: "Interactive milestone tribute with memory wall, gallery & ambient audio.",
    description:
      "A warm digital keepsake where friends and family browse curated photo chapters, toggle gentle ambient music, and pin birthday wishes.",
    palette: ["#F5EFE8", "#D8B5B5", "#720D20"],
    highlights: [
      "Interactive Guestbook",
      "Curated Photo Chapters",
      "Ambient Sound Toggle",
    ],
    year: "Concept 2026",
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Every website is designed around your idea.",
    detail:
      "No recycled layouts or cookie-cutter themes—we begin with your story, audience, and purpose.",
  },
  {
    number: "02",
    title: "Mobile-first and responsive layouts.",
    detail:
      "Whether a guest opens your link on an iPhone or a studio monitor, every detail stays balanced and crisp.",
  },
  {
    number: "03",
    title: "Modern animations and interactive experiences.",
    detail:
      "Intentional motion, tactile transitions, and interactive elements that invite curiosity without clutter.",
  },
  {
    number: "04",
    title: "Affordable packages.",
    detail:
      "Transparent, thoughtfully scoped pricing tailored to personal celebrations, solo founders, and growing businesses.",
  },
  {
    number: "05",
    title: "Personalised attention.",
    detail:
      "You collaborate directly with the designers crafting your site—never passed through layers of account managers.",
  },
  {
    number: "06",
    title: "Reliable communication.",
    detail:
      "Clear timelines, regular visual previews, and prompt updates via WhatsApp or email from concept to launch.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Share Your Idea",
    description:
      "Tell us what you are building or celebrating—your vision, inspiration, timeline, and the feeling you want visitors to leave with.",
  },
  {
    step: "02",
    title: "We Design Your Experience",
    description:
      "We shape the typography, layout, copy structure, and interactive details into a live, bespoke digital prototype.",
  },
  {
    step: "03",
    title: "Review & Refine",
    description:
      "Explore the preview on desktop and mobile, share feedback directly with us, and watch every detail come into sharp focus.",
  },
  {
    step: "04",
    title: "Launch Your Website",
    description:
      "We polish performance, configure your custom domain and SEO metadata, and launch your website into the world seamlessly.",
  },
];

export const WEBSITE_TYPES = [
  "Business Website",
  "Wedding Website",
  "Birthday Website",
  "Personal / Portfolio Website",
  "Event Website",
  "Custom Website / Unique Idea",
];

export const BUDGET_RANGES = [
  "Under $300 / ₹25,000",
  "$300 – $700 / ₹25,000 – ₹60,000",
  "$700 – $1,500 / ₹60,000 – ₹1,25,000",
  "$1,500+ / Custom Scope",
  "Not sure yet — let's discuss",
];
