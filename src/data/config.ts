export const SITE_CONFIG = {
  brandName: "ক্রয় বিডি",
  brandEn: "KROYBD",
  tagline: "মাত্র ২৪ ঘণ্টায় আপনার ব্যবসার প্রফেশনাল ল্যান্ডিং পেজ",
  whatsappNumber: "8801XXXXXXXXX", // <-- আপনার আসল WhatsApp নম্বর দিন (যেমন: 8801712345678)
  displayPhone: "+880 1XXX-XXXXXX",
  email: "support@kroybd.com",
  responseTime: "গড় উত্তর: ১৫ মিনিট",
  socials: {
    facebook: "https://facebook.com/",
    github: "https://github.com/kakonroy150636",
    linkedin: "https://linkedin.com/",
  },
};

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
