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
    tier: "regular",
    category: "Portfolio",
    priceBdt: 990,
    description: "ফ্রিল্যান্সার ও ডেভেলপারদের জন্য ক্লিন ডার্ক-মোড পোর্টফোলিও টেমপ্লেট।",
    thumbnail: "/thumbnails/dev-portfolio-pro.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/dev-portfolio-pro/",
    features: ["২৪ ঘণ্টায় ডেলিভারি", "১০০% মোবাইল রেসপন্সিভ", "প্রজেক্ট শোকেস ও কন্টাক্ট ফর্ম", "কাস্টম কালার সাপোর্ট"],
    featured: true,
  },
  {
    id: "tpl-02",
    slug: "royal-hindu-wedding",
    title: "রয়্যাল ওয়েডিং ইনভিটেশন",
    tier: "standard",
    category: "Wedding",
    priceBdt: 1990,
    description: "বিয়ের ডিজিটাল নিমন্ত্রণপত্র—কাউন্টডাউন, ভেন্যু ম্যাপ ও ফটো গ্যালারিসহ।",
    thumbnail: "/thumbnails/royal-hindu-wedding.webp",
    demoUrl: "https://kakonroy150636.github.io/Hindu-bride-3/",
    features: ["লাইভ কাউন্টডাউন টাইমার", "গুগল ম্যাপ লোকেশন", "ব্যাকগ্রাউন্ড মিউজিক অপশন", "হোয়াটসঅ্যাপ RSVP"],
    featured: true,
  },
  {
    id: "tpl-03",
    slug: "photographer-studio-elite",
    title: "ফটোগ্রাফি স্টুডিও এলিট",
    tier: "premium",
    category: "Business",
    priceBdt: 3490,
    description: "ফটোগ্রাফার ও ক্রিয়েটিভ এজেন্সির জন্য হাই-কনভার্টিং ল্যান্ডিং পেজ ও বুকিং।",
    thumbnail: "/thumbnails/photographer-studio-elite.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/photographer-studio-elite/",
    features: ["ফুল-স্ক্রিন পোর্টফোলিও গ্যালারি", "প্যাকেজ প্রাইসিং টেবিল", "ডাইরেক্ট বুকিং ফর্ম", "SEO অপ্টিমাইজড"],
    featured: true,
  },
  {
    id: "tpl-04",
    slug: "memory-gift-special",
    title: "স্পেশাল মেমোরি গিফট পেজ",
    tier: "regular",
    category: "Personal",
    priceBdt: 790,
    description: "প্রিয়জনের জন্মদিন বা অ্যানিভার্সারির জন্য ইন্টারঅ্যাক্টিভ সারপ্রাইজ ওয়েবসাইট।",
    thumbnail: "/thumbnails/memory-gift-special.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/memory-gift-special/",
    features: ["ফটো স্টোরি টাইমলাইন", "কাস্টম মিউজিক প্লেয়ার", "সারপ্রাইজ মেসেজ কার্ড", "২৪ ঘণ্টায় লাইভ"],
    featured: true,
  },
  {
    id: "tpl-05",
    slug: "gadget-shop-express",
    title: "গ্যাজেট ও ফ্যাশন শপ এক্সপ্রেস",
    tier: "standard",
    category: "E-commerce",
    priceBdt: 2490,
    description: "ফেসবুক বিজনেস ও অনলাইন শপের জন্য অর্ডার ফর্ম ও হোয়াটসঅ্যাপ চেকআউট পেজ।",
    thumbnail: "/thumbnails/gadget-shop-express.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/gadget-shop-express/",
    features: ["প্রোডাক্ট ক্যাটালগ ও ফিল্টার", "১-ক্লিক হোয়াটসঅ্যাপ অর্ডার", "বিকাশ/নগদ পেমেন্ট গাইড", "আল্ট্রা ফাস্ট লোডিং"],
    featured: true,
  },
  {
    id: "tpl-06",
    slug: "agency-nexus-pro",
    title: "কর্পোরেট ও এজেন্সি নেক্সাস",
    tier: "premium",
    category: "Business",
    priceBdt: 3990,
    description: "স্টার্টআপ ও ডিজিটাল এজেন্সির জন্য কাস্টম অ্যানিমেশনসহ প্রিমিয়াম ওয়েবসাইট।",
    thumbnail: "/thumbnails/agency-nexus-pro.webp",
    demoUrl: "https://kakonroy150636.github.io/kroy-templates/agency-nexus-pro/",
    features: ["বেন্টো গ্রিড ও স্মুথ স্ক্রল", "কাস্টম ব্র্যান্ড কালার", "লিড জেনারেশন ফর্ম", "৭ দিন ফ্রি সাপোর্ট"],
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
