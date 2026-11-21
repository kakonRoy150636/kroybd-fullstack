import Link from "next/link";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/config";

export function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 py-14 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        <div className="space-y-3">
          <img src="/brand/kroybd-logo.png" alt="KROYBD" className="h-16 w-auto object-contain bg-white/95 rounded-xl p-1.5" />
          <p className="text-gray-400 leading-relaxed">
            মাত্র ২৪ ঘণ্টায় আপনার ব্যবসা, পোর্টফোলিও বা ইভেন্টের জন্য প্রফেশনাল ও আল্ট্রা-ফাস্ট ওয়েবসাইট।
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">কুইক লিংক</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/templates" className="hover:text-white">সব টেমপ্লেট</Link></li>
            <li><Link href="/#pricing" className="hover:text-white">প্রাইসিং টিয়ার</Link></li>
            <li><Link href="/#how-it-works" className="hover:text-white">কীভাবে কাজ করে</Link></li>
            <li><Link href="/order" className="hover:text-white">কাস্টম অর্ডার</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">কালেকশন</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/templates?tier=regular" className="hover:text-white">রেগুলার টেমপ্লেট</Link></li>
            <li><Link href="/templates?tier=standard" className="hover:text-white">স্ট্যান্ডার্ড টেমপ্লেট</Link></li>
            <li><Link href="/templates?tier=premium" className="hover:text-white">প্রিমিয়াম টেমপ্লেট</Link></li>
            <li><Link href="/admin" className="hover:text-white">অ্যাডমিন প্যানেল</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">যোগাযোগ</h4>
          <ul className="space-y-2 text-gray-400">
            <li>{SITE_CONFIG.email}</li>
            <li>{SITE_CONFIG.displayPhone}</li>
            <li className="pt-1">
              <a
                href={buildWhatsAppUrl("হ্যালো ক্রয় বিডি, আমি সাপোর্ট চাই।")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-medium hover:underline"
                style={{ color: "var(--accent)" }}
              >
                সরাসরি WhatsApp চ্যাট →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.brandEn}). সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}
