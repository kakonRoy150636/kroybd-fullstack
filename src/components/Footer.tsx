import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/config";

const FOOTER_LINKS = [
  { label: "সব টেমপ্লেট", href: "/templates" },
  { label: "প্রাইসিং টিয়ার", href: "/#pricing" },
  { label: "কীভাবে কাজ করে", href: "/#how-it-works" },
  { label: "কাস্টম অর্ডার", href: "/order" },
];

const FOOTER_COLLECTIONS = [
  { label: "রেগুলার টেমপ্লেট", href: "/templates?tier=regular" },
  { label: "স্ট্যান্ডার্ড টেমপ্লেট", href: "/templates?tier=standard" },
  { label: "প্রিমিয়াম টেমপ্লেট", href: "/templates?tier=premium" },
  { label: "অ্যাডমিন প্যানেল", href: "/admin" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20 py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        <div className="space-y-3">
          <BrandLogo size="lg" className="bg-white/90 rounded-xl p-1.5 drop-shadow-md" />
          <p className="text-gray-400 leading-relaxed">
            মাত্র ২৪ ঘণ্টায় আপনার ব্যবসা, পোর্টফোলিও বা ইভেন্টের জন্য প্রফেশনাল ও আল্ট্রা-ফাস্ট ওয়েবসাইট।
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3 tracking-tight uppercase text-xs">কুইক লিংক</h4>
          <ul className="space-y-2 text-gray-400">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3 tracking-tight uppercase text-xs">ক্যাটাগরি</h4>
          <ul className="space-y-2 text-gray-400">
            {FOOTER_COLLECTIONS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3 tracking-tight uppercase text-xs">যোগাযোগ</h4>
          <ul className="space-y-2 text-gray-400">
            <li>{SITE_CONFIG.email}</li>
            <li>{SITE_CONFIG.displayPhone}</li>
            <li className="pt-1">
              <a
                href={buildWhatsAppUrl("হ্যালো ক্রয় বিডি, আমি সাপোর্ট চাই।")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-white transition-colors"
                style={{ color: "var(--accent)" }}
              >
                সরাসরি WhatsApp চ্যাট →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.brandEn}). সর্বস্বত্ব সংরক্ষিত।</p>
        <div className="flex items-center gap-4 text-gray-400">
          <a
            href={SITE_CONFIG.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="Facebook"
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 3.248 1.268 6.148 3.177 8.32v2.879h2.798v-2.879h2.652c.334-.002 1.485-.002 1.815-.002v2.253h-2.375c-.01-.001-.02-.002-.03-.003l-.001-.001c-.036-.011-.066-.028-.102-.04l-.022-.007a3 3 0 0 1-.212-.135c-.04-.03-.074-.067-.111-.101l-.005-.004a2 2 0 0 1-.17-.234c-.014-.025-.033-.046-.043-.073l-.004-.01c-.018-.045-.027-.092-.028-.14a3 3 0 0 1 .024-.41c.005-.034.015-.065.025-.097l.001-.004c.022-.074.056-.143.094-.21l.008-.013c.029-.047.054-.097.086-.141q.048-.066.1-.127c.02-.024.044-.045.065-.067a1 1 0 0 1 .097-.097c.022-.02.043-.045.067-.065q.061-.052.127-.1c.044-.032.094-.057.141-.086l.013-.008c.067-.038.136-.072.21-.094l.004-.001c.032-.01.063-.02.097-.025.125-.022.25-.026.41-.024.048.001.095.01.14.028l.01.004c.027.01.048.029.073.043l.004.005c.034.037.071.071.101.111l.007.022a3 3 0 0 1 .135.212l.007.022c.012.04.029.066.04.102l.001.001c.001.01.002.02.003.03h2.253v-2.253c.33-.001 1.481-.001 1.815.002h2.651v2.879H15.177c-1.91-2.172-3.177-5.072-3.177-8.32C12 5.373 6.626 0 12 0z"/></svg>
          </a>
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.201c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.96-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.627-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.205-6.086 8.205-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
