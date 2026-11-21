import { PrismaClient, TemplateTier } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";

const prisma = new PrismaClient();

function makeMiniSiteHtml(title: string, subtitle: string, accent: string, bg1: string, bg2: string, badge: string) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0;padding:0;font-family:system-ui,sans-serif;}
    body{background:${bg1};color:#fff;padding:28px;line-height:1.45;}
    .nav{display:flex;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.1);font-size:13px;}
    .hero{margin:24px 0;padding:28px;border-radius:18px;background:linear-gradient(135deg,${bg2},rgba(255,255,255,0.03));border:1px solid rgba(255,255,255,0.12);}
    .badge{display:inline-block;padding:4px 10px;border-radius:99px;font-size:10px;font-weight:700;background:${accent};color:#050505;margin-bottom:10px;}
    h1{font-size:26px;margin-bottom:8px;} p{font-size:13px;color:#cbd5e1;}
    .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px;}
    .card{padding:16px;border-radius:14px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);}
    .card h4{font-size:13px;color:${accent};}
  </style></head><body>
    <div class="nav"><strong>${title}</strong><span>Work • Pricing • Contact</span></div>
    <div class="hero"><span class="badge">${badge}</span><h1>${title}</h1><p>${subtitle}</p></div>
    <div class="grid"><div class="card"><h4>99 Speed Score</h4></div><div class="card"><h4>24h Express Launch</h4></div></div>
  </body></html>`;
}

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@kroybd.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMeStrongPass!2026";

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "KROY Admin",
      passwordHash: hashPassword(adminPassword),
      role: "SUPER_ADMIN",
    },
  });

  const initialTemplates: Array<{
    slug: string;
    title: string;
    tier: TemplateTier;
    category: string;
    priceBdt: number;
    descriptionBn: string;
    descriptionEn: string;
    featuresBn: string[];
    featuresEn: string[];
    accentColor: string;
    gradientCss: string;
    featured: boolean;
    sourceHtml: string;
  }> = [
    {
      slug: "dev-portfolio-pro",
      title: "Dev Portfolio Pro",
      tier: "regular",
      category: "Portfolio",
      priceBdt: 990,
      descriptionBn: "ডার্ক পোর্টফোলিও • ২৪ ঘণ্টায় লাইভ",
      descriptionEn: "Minimal dark developer portfolio • Live in 24h",
      featuresBn: ["২৪ ঘণ্টায় ডেলিভারি", "মোবাইল রেসপন্সিভ", "কাস্টম কালার"],
      featuresEn: ["24h Delivery", "Mobile Responsive", "Custom Brand Colors"],
      accentColor: "#10b981",
      gradientCss: "linear-gradient(135deg, #064e3b, #09090b)",
      featured: false,
      sourceHtml: makeMiniSiteHtml("Dev Portfolio Pro", "Minimal Developer Portfolio", "#10b981", "#09090b", "#064e3b", "PORTFOLIO"),
    },
    {
      slug: "royal-wedding-gold",
      title: "Royal Wedding",
      tier: "standard",
      category: "Wedding",
      priceBdt: 1990,
      descriptionBn: "ডিজিটাল ইনভিটেশন • ম্যাপ ও গ্যালারি",
      descriptionEn: "Digital wedding invite with venue map & gallery",
      featuresBn: ["কাউন্টডাউন", "গুগল ম্যাপ", "WhatsApp RSVP"],
      featuresEn: ["Live Countdown", "Google Maps Venue", "WhatsApp RSVP"],
      accentColor: "#ff7a59",
      gradientCss: "linear-gradient(135deg, #1d4ed8, #0f172a)",
      featured: true,
      sourceHtml: makeMiniSiteHtml("Royal Wedding", "Countdown & Venue Map", "#ff7a59", "#0f172a", "#1d4ed8", "POPULAR"),
    },
    {
      slug: "studio-elite",
      title: "Studio Elite",
      tier: "premium",
      category: "Business",
      priceBdt: 3490,
      descriptionBn: "ফটোগ্রাফি ও এজেন্সি বুকিং",
      descriptionEn: "Photography & creative agency booking site",
      featuresBn: ["গ্যালারি", "বুকিং ফর্ম", "SEO রেডি"],
      featuresEn: ["Portfolio Gallery", "Booking Form", "SEO Optimized"],
      accentColor: "#ff7a59",
      gradientCss: "linear-gradient(135deg, #7c2d12, #0f172a)",
      featured: false,
      sourceHtml: makeMiniSiteHtml("Studio Elite", "Creative Agency Showcase", "#ff7a59", "#0a0a0c", "#7c2d12", "PREMIUM"),
    },
    {
      slug: "memory-gift",
      title: "Memory Gift",
      tier: "regular",
      category: "Personal",
      priceBdt: 790,
      descriptionBn: "সারপ্রাইজ ফটো ও মিউজিক পেজ",
      descriptionEn: "Interactive surprise photo & music gift page",
      featuresBn: ["ফটো স্টোরি", "মিউজিক প্লেয়ার", "২৪ ঘণ্টায় লাইভ"],
      featuresEn: ["Photo Timeline", "Audio Player", "Live in 24h"],
      accentColor: "#f472b6",
      gradientCss: "linear-gradient(135deg, #500724, #09090b)",
      featured: false,
      sourceHtml: makeMiniSiteHtml("Memory Gift", "Interactive Gift Page", "#f472b6", "#0d0710", "#500724", "PERSONAL"),
    },
    {
      slug: "gadget-express",
      title: "Gadget Express",
      tier: "standard",
      category: "E-commerce",
      priceBdt: 2490,
      descriptionBn: "WhatsApp চেকআউট শপ",
      descriptionEn: "Fast single-click WhatsApp checkout store",
      featuresBn: ["প্রোডাক্ট ফিল্টার", "১-ক্লিক অর্ডার", "আল্ট্রা ফাস্ট"],
      featuresEn: ["Product Filter", "1-Click WhatsApp Order", "Ultra Fast"],
      accentColor: "#38bdf8",
      gradientCss: "linear-gradient(135deg, #0c4a6e, #09090b)",
      featured: false,
      sourceHtml: makeMiniSiteHtml("Gadget Express", "Fast WhatsApp Shop", "#38bdf8", "#070d16", "#0c4a6e", "SHOP"),
    },
    {
      slug: "nexus-agency",
      title: "Nexus Agency",
      tier: "premium",
      category: "Business",
      priceBdt: 3990,
      descriptionBn: "স্টার্টআপ ও SaaS ল্যান্ডিং",
      descriptionEn: "Startup & SaaS landing with Lenis motion",
      featuresBn: ["Lenis স্ক্রল", "বেন্টো গ্রিড", "৭ দিন সাপোর্ট"],
      featuresEn: ["Lenis Smooth Scroll", "Bento Grid", "7 Days Support"],
      accentColor: "#60a5fa",
      gradientCss: "linear-gradient(135deg, #1e3a8a, #09090b)",
      featured: false,
      sourceHtml: makeMiniSiteHtml("Nexus Agency", "Modern SaaS Landing", "#60a5fa", "#090b14", "#1e3a8a", "AGENCY"),
    },
  ];

  for (const tpl of initialTemplates) {
    await prisma.template.upsert({
      where: { slug: tpl.slug },
      update: {},
      create: tpl,
    });
  }

  const defaultSettings: Record<string, string> = {
    whatsapp_number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801700000000",
    default_theme: "coral-blue",
    default_language: "en",
    bkash_number: "01700-000000",
    nagad_number: "01700-000000",
  };

  for (const [key, value] of Object.entries(defaultSettings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }

  console.log("Seed completed: admin user, 6 templates, and default site settings ready.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
