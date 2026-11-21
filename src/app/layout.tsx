import type { Metadata } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kroybd.com"),
  title: {
    template: "%s | ক্রয় বিডি (KROYBD)",
    default: "ক্রয় বিডি (KROYBD) | মাত্র ২৪ ঘণ্টায় প্রফেশনাল ল্যান্ডিং পেজ",
  },
  description: "রেডিমেড প্রিমিয়াম টেমপ্লেট ও কাস্টম ওয়েবসাইট মাত্র ২৪ ঘণ্টায় লাইভ।",
  icons: { icon: "/brand/kroybd-icon.png" },
  openGraph: {
    siteName: "ক্রয় বিডি (KROYBD)",
    locale: "bn_BD",
    type: "website",
    images: [{ url: "/brand/kroybd-logo.png", width: 1200, height: 630, alt: "KROYBD" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/kroybd-logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" data-theme="emerald" className={`${hindSiliguri.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased selection:bg-emerald-500/30">
        <ThemeProvider>
          <SmoothScroll>
            <Navbar />
            <main className="pt-24">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
