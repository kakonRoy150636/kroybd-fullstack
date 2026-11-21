import type { Metadata } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getServerLocale } from "@/lib/server-locale";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = getServerLocale();
  const isBangla = locale === "bn";
  const brandName = isBangla ? "ক্রয় বিডি (KROYBD)" : "KROYBD";

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kroybd.com"),
    title: {
      template: `%s | ${brandName}`,
      default: isBangla
        ? "ক্রয় বিডি (KROYBD) | মাত্র ২৪ ঘণ্টায় প্রফেশনাল ল্যান্ডিং পেজ"
        : "KROYBD | Professional Landing Pages in 24 Hours",
    },
    description: isBangla
      ? "রেডিমেড প্রিমিয়াম টেমপ্লেট ও কাস্টম ওয়েবসাইট মাত্র ২৪ ঘণ্টায় লাইভ।"
      : "Ready-made premium templates and custom websites, live in just 24 hours.",
    icons: { icon: "/brand/kroy-studio-icon.png" },
    openGraph: {
      siteName: brandName,
      locale: isBangla ? "bn_BD" : "en_US",
      type: "website",
      images: [{ url: "/brand/kroy-studio-logo.png", width: 813, height: 242, alt: "KROY — 24H Web Studio" }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/brand/kroy-studio-logo.png"],
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = getServerLocale();

  return (
    <html lang={locale} data-theme="coral-blue" className={`${hindSiliguri.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider initialLocale={locale}>
          <ThemeProvider>
            <SmoothScroll>
              <Navbar />
              <main className="pt-24">{children}</main>
              <Footer />
              <FloatingWhatsApp />
            </SmoothScroll>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
