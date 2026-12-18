// Your software products. Edit this list: name, price, links, features.
// price: 0 means free. Anything above 0 is shown as paid (USD).
// NOTE: descriptions, prices and links below are MOCK content — update before launch.

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  priceNote?: string;
  monthly?: boolean;
  platforms: string[];
  tech: string[];
  features: string[];
  status: "Live" | "Beta" | "Coming soon";
  accent: string; // tailwind gradient classes for the card art
  icon: string; // short glyph shown on the card
  links: { label: string; href: string }[];
};

export const products: Product[] = [
  {
    slug: "rohas-rental",
    name: "Rohas Rental",
    tagline: "Manage rooms, tenants and monthly bills from your phone.",
    description:
      "Built for landlords and apartment owners in Cambodia. Track rooms and tenants, record water and electricity meter readings, generate monthly invoices in KHR or USD, and send payment reminders by Telegram — no spreadsheets.",
    price: 9,
    monthly: true,
    priceNote: "per month · 14-day free trial",
    platforms: ["iOS", "Android"],
    tech: ["Flutter", "GetX", "Firebase"],
    features: [
      "Rooms, tenants & contracts",
      "Water / electricity meter readings",
      "Auto monthly invoices (KHR / USD)",
      "Telegram payment reminders",
      "Income & overdue reports",
      "Khmer and English UI",
    ],
    status: "Live",
    accent: "from-sky-400 via-blue-500 to-indigo-600",
    icon: "RR",
    links: [
      { label: "Start free trial", href: "#" },
      { label: "App Store", href: "#" },
      { label: "Google Play", href: "#" },
    ],
  },
  {
    slug: "rohas-desk-pro",
    name: "Rohas Desk Pro",
    tagline: "Helpdesk and ticketing for small teams.",
    description:
      "A simple support desk for IT and customer-service teams. Customers raise tickets from web or mobile, staff assign, chat and resolve them, and managers see response times and workload on one dashboard.",
    price: 49,
    priceNote: "one-time license · per team",
    platforms: ["Web", "iOS", "Android"],
    tech: ["Flutter", "FastAPI", "PostgreSQL"],
    features: [
      "Ticket inbox with assign & priority",
      "In-ticket chat and file attachments",
      "SLA timers and escalation",
      "Role-based access",
      "Team performance dashboard",
      "Self-hosted or cloud",
    ],
    status: "Beta",
    accent: "from-fuchsia-400 via-purple-500 to-violet-700",
    icon: "DP",
    links: [
      { label: "Buy license", href: "#" },
      { label: "Live demo", href: "#" },
    ],
  },
  {
    slug: "rohas-resume-builder",
    name: "Rohas Resume Builder",
    tagline: "Make a clean, one-page CV in minutes — free.",
    description:
      "Pick a template, fill in your experience and skills, and export a polished PDF ready to send to HR. Made for Cambodian job seekers, with photo support and Khmer-friendly fonts.",
    price: 0,
    platforms: ["Web", "iOS", "Android"],
    tech: ["Flutter", "PDF"],
    features: [
      "Professional one-page templates",
      "Photo, skills & references sections",
      "Export to PDF",
      "Khmer and English fonts",
      "Saved on your device — no sign-up",
    ],
    status: "Live",
    accent: "from-emerald-400 via-teal-500 to-cyan-600",
    icon: "CV",
    links: [
      { label: "Open web app", href: "#" },
      { label: "App Store", href: "#" },
      { label: "Google Play", href: "#" },
    ],
  },
  {
    slug: "rohas-cleaner",
    name: "Rohas Cleaner",
    tagline: "Free up space on your Mac in one click.",
    description:
      "Finds and clears what fills a developer's disk: Xcode DerivedData, old simulators, build folders, caches and logs. Shows what is safe to delete before anything is removed.",
    price: 0,
    platforms: ["macOS"],
    tech: ["Swift", "SwiftUI"],
    features: [
      "Scan disk usage by category",
      "Xcode, Flutter & Gradle cleanup",
      "Preview before delete",
      "Never touches your files or backups",
      "Menu bar quick clean",
    ],
    status: "Coming soon",
    accent: "from-amber-300 via-orange-400 to-rose-500",
    icon: "RC",
    links: [{ label: "Join waitlist", href: "#" }],
  },
];

export const formatPrice = (p: Product) => (p.price === 0 ? "Free" : `$${p.price}${p.monthly ? "/mo" : ""}`);
