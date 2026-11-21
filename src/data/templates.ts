import type { Locale } from "@/data/i18n";

export type Tier = "regular" | "standard" | "premium";
export type Category = "Portfolio" | "Business" | "Wedding" | "Personal" | "E-commerce";

export interface TemplateItem {
  id: string;
  slug: string;
  title: string;
  tier: Tier;
  category: Category;
  priceBdt: number;
  description: string;
  titleEn?: string;
  titleBn?: string;
  descriptionEn?: string;
  descriptionBn?: string;
  featuresEn?: string[];
  featuresBn?: string[];
  thumbnail: string;
  demoUrl: string;
  features: string[];
  featured?: boolean;
}

export const INITIAL_TEMPLATES: TemplateItem[] = [
  {
    id: "tpl-01",
    slug: "dev-portfolio-pro",
    title: "ডেভেলপার পোর্টফোলিও প্রো",
    titleEn: "Developer Portfolio Pro",
    tier: "regular",
    category: "Portfolio",
    priceBdt: 990,
    description: "ফ্রিল্যান্সার ও ডেভেলপারদের জন্য ক্লিন ডার্ক-মোড পোর্টফোলিও টেমপ্লেট।",
    descriptionEn: "A clean dark-mode portfolio template for freelancers and developers.",
    thumbnail: "/thumbnails/dev-portfolio-pro.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/dev-portfolio-pro/",
    features: ["২৪ ঘণ্টায় ডেলিভারি", "১০০% মোবাইল রেসপন্সিভ", "প্রজেক্ট শোকেস ও কন্টাক্ট ফর্ম", "কাস্টম কালার সাপোর্ট"],
    featuresEn: ["24-hour delivery", "100% mobile responsive", "Project showcase and contact form", "Custom color support"],
    featured: true,
  },
  {
    id: "tpl-02",
    slug: "royal-hindu-wedding",
    title: "রয়্যাল ওয়েডিং ইনভিটেশন",
    titleEn: "Royal Wedding Invitation",
    tier: "standard",
    category: "Wedding",
    priceBdt: 1990,
    description: "বিয়ের ডিজিটাল নিমন্ত্রণপত্র—কাউন্টডাউন, ভেন্যু ম্যাপ ও ফটো গ্যালারিসহ।",
    descriptionEn: "A digital wedding invitation with countdown, venue map, and photo gallery.",
    thumbnail: "/thumbnails/royal-hindu-wedding.webp",
    demoUrl: "https://kakonroy150636.github.io/Hindu-bride-3/",
    features: ["লাইভ কাউন্টডাউন টাইমার", "গুগল ম্যাপ লোকেশন", "ব্যাকগ্রাউন্ড মিউজিক অপশন", "হোয়াটসঅ্যাপ RSVP"],
    featuresEn: ["Live countdown timer", "Google Maps location", "Background music option", "WhatsApp RSVP"],
    featured: true,
  },
  {
    id: "tpl-03",
    slug: "photographer-studio-elite",
    title: "ফটোগ্রাফি স্টুডিও এলিট",
    titleEn: "Photography Studio Elite",
    tier: "premium",
    category: "Business",
    priceBdt: 3490,
    description: "ফটোগ্রাফার ও ক্রিয়েটিভ এজেন্সির জন্য হাই-কনভার্টিং ল্যান্ডিং পেজ ও বুকিং।",
    descriptionEn: "A high-converting landing page and booking flow for photographers and creative agencies.",
    thumbnail: "/thumbnails/photographer-studio-elite.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/photographer-studio-elite/",
    features: ["ফুল-স্ক্রিন পোর্টফোলিও গ্যালারি", "প্যাকেজ প্রাইসিং টেবিল", "ডাইরেক্ট বুকিং ফর্ম", "SEO অপ্টিমাইজড"],
    featuresEn: ["Full-screen portfolio gallery", "Package pricing table", "Direct booking form", "SEO optimized"],
    featured: true,
  },
  {
    id: "tpl-04",
    slug: "memory-gift-special",
    title: "স্পেশাল মেমোরি গিফট পেজ",
    titleEn: "Special Memory Gift Page",
    tier: "regular",
    category: "Personal",
    priceBdt: 790,
    description: "প্রিয়জনের জন্মদিন বা অ্যানিভার্সারির জন্য ইন্টারঅ্যাক্টিভ সারপ্রাইজ ওয়েবসাইট।",
    descriptionEn: "An interactive surprise website for a loved one's birthday or anniversary.",
    thumbnail: "/thumbnails/memory-gift-special.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/memory-gift-special/",
    features: ["ফটো স্টোরি টাইমলাইন", "কাস্টম মিউজিক প্লেয়ার", "সারপ্রাইজ মেসেজ কার্ড", "২৪ ঘণ্টায় লাইভ"],
    featuresEn: ["Photo story timeline", "Custom music player", "Surprise message card", "Live in 24 hours"],
    featured: true,
  },
  {
    id: "tpl-05",
    slug: "gadget-shop-express",
    title: "গ্যাজেট ও ফ্যাশন শপ এক্সপ্রেস",
    titleEn: "Gadget & Fashion Shop Express",
    tier: "standard",
    category: "E-commerce",
    priceBdt: 2490,
    description: "ফেসবুক বিজনেস ও অনলাইন শপের জন্য অর্ডার ফর্ম ও হোয়াটসঅ্যাপ চেকআউট পেজ।",
    descriptionEn: "An order form and WhatsApp checkout page for Facebook businesses and online stores.",
    thumbnail: "/thumbnails/gadget-shop-express.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/gadget-shop-express/",
    features: ["প্রোডাক্ট ক্যাটালগ ও ফিল্টার", "১-ক্লিক হোয়াটসঅ্যাপ অর্ডার", "বিকাশ/নগদ পেমেন্ট গাইড", "আল্ট্রা ফাস্ট লোডিং"],
    featuresEn: ["Product catalog and filters", "One-click WhatsApp orders", "bKash/Nagad payment guide", "Ultra-fast loading"],
    featured: true,
  },
  {
    id: "tpl-06",
    slug: "agency-nexus-pro",
    title: "কর্পোরেট ও এজেন্সি নেক্সাস",
    titleEn: "Corporate & Agency Nexus",
    tier: "premium",
    category: "Business",
    priceBdt: 3990,
    description: "স্টার্টআপ ও ডিজিটাল এজেন্সির জন্য কাস্টম অ্যানিমেশনসহ প্রিমিয়াম ওয়েবসাইট।",
    descriptionEn: "A premium website with custom animations for startups and digital agencies.",
    thumbnail: "/thumbnails/agency-nexus-pro.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/agency-nexus-pro/",
    features: ["বেন্টো গ্রিড ও স্মুথ স্ক্রল", "কাস্টম ব্র্যান্ড কালার", "লিড জেনারেশন ফর্ম", "৭ দিন ফ্রি সাপোর্ট"],
    featuresEn: ["Bento grid and smooth scrolling", "Custom brand colors", "Lead generation form", "7 days of free support"],
    featured: true,
  },
];

export const TIER_META: Record<Tier, { label: string; badge: string; priceFrom: string; subtitle: string; features: string[] }> = {
  regular: {
    label: "রেগুলার",
    badge: "সাশ্রয়ী",
    priceFrom: "৳৭৯০",
    subtitle: "ব্যক্তিগত পোর্টফোলিও, গিফট বা ছোট প্রজেক্টের জন্য সেরা।",
    features: ["রেডিমেড প্রিমিয়াম ডিজাইন", "আপনার টেক্সট ও ছবি সেটআপ", "১০০% মোবাইল রেসপন্সিভ", "২৪ ঘণ্টায় লাইভ ডেলিভারি"],
  },
  standard: {
    label: "স্ট্যান্ডার্ড",
    badge: "মোস্ট পপুলার",
    priceFrom: "৳১,৯৯০",
    subtitle: "বিজনেস ল্যান্ডিং পেজ, ওয়েডিং ও অনলাইন শপের জন্য আদর্শ।",
    features: ["কাস্টম ব্র্যান্ড কালার ও ফন্ট", "হোয়াটসঅ্যাপ ও অর্ডার ফর্ম সেটআপ", "কাস্টম ডোমেইন কানেকশন গাইড", "বেসিক SEO ও স্পিড অপ্টিমাইজেশন", "২ বার ফ্রি রিভিশন"],
  },
  premium: {
    label: "প্রিমিয়াম",
    badge: "কমপ্লিট",
    priceFrom: "৳৩,৪৯০",
    subtitle: "বড় বিজনেস, ফটোগ্রাফি স্টুডিও ও কাস্টম ব্র্যান্ডিংয়ের জন্য।",
    features: ["কাস্টম সেকশন ও অ্যাডভান্সড অ্যানিমেশন", "কমপ্লিট SEO ও অ্যানালিটিক্স সেটআপ", "হাই-কনভার্টিং কপিরাইটিং সাপোর্ট", "প্রায়োরিটি ২৪/৭ হোয়াটসঅ্যাপ সাপোর্ট", "আনলিমিটেড রিভিশন (৭ দিন)"],
  },
};

const TIER_META_EN: Record<Tier, { label: string; badge: string; priceFrom: string; subtitle: string; features: string[] }> = {
  regular: {
    label: "Regular",
    badge: "Affordable",
    priceFrom: "৳790",
    subtitle: "Best for personal portfolios, gifts, and small projects.",
    features: ["Ready-made premium design", "Your text and images set up", "100% mobile responsive", "Live delivery in 24 hours"],
  },
  standard: {
    label: "Standard",
    badge: "Most Popular",
    priceFrom: "৳1,990",
    subtitle: "Ideal for business landing pages, weddings, and online shops.",
    features: ["Custom brand colors and fonts", "WhatsApp and order form setup", "Custom domain connection guide", "Basic SEO and speed optimization", "2 free revisions"],
  },
  premium: {
    label: "Premium",
    badge: "Complete",
    priceFrom: "৳3,490",
    subtitle: "For larger businesses, photography studios, and custom branding.",
    features: ["Custom sections and advanced animation", "Complete SEO and analytics setup", "High-converting copywriting support", "Priority 24/7 WhatsApp support", "Unlimited revisions (7 days)"],
  },
};

const CATEGORY_LABELS: Record<Locale, Record<"All" | Category, string>> = {
  en: {
    All: "All",
    Portfolio: "Portfolio",
    Business: "Business",
    Wedding: "Wedding",
    Personal: "Personal",
    "E-commerce": "E-commerce",
  },
  bn: {
    All: "সব",
    Portfolio: "পোর্টফোলিও",
    Business: "বিজনেস",
    Wedding: "ওয়েডিং",
    Personal: "ব্যক্তিগত",
    "E-commerce": "ই-কমার্স",
  },
};

export function getTierMeta(locale: Locale) {
  return locale === "bn" ? TIER_META : TIER_META_EN;
}

export function getCategoryLabel(category: "All" | Category, locale: Locale) {
  return CATEGORY_LABELS[locale][category];
}

export function getLocalizedTemplate(item: TemplateItem, locale: Locale): TemplateItem {
  return {
    ...item,
    title: locale === "en" ? item.titleEn ?? item.title : item.titleBn ?? item.title,
    description: locale === "en" ? item.descriptionEn ?? item.description : item.descriptionBn ?? item.description,
    features: locale === "en" ? item.featuresEn ?? item.features : item.featuresBn ?? item.features,
  };
}

export function formatPrice(priceBdt: number, locale: Locale) {
  return `৳${priceBdt.toLocaleString(locale === "bn" ? "bn-BD" : "en-BD")}`;
}
