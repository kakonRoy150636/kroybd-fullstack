"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Monitor, Smartphone, Check, ExternalLink, ShoppingBag } from "lucide-react";
import { formatPrice, getCategoryLabel, getLocalizedTemplate, getTierMeta, TemplateItem } from "@/data/templates";
import { useLanguage } from "@/components/LanguageProvider";
import { MESSAGES } from "@/data/i18n";

interface Props {
  item: TemplateItem | null;
  onClose: () => void;
}

export function QuickViewModal({ item, onClose }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [item, onClose]);

  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  if (!item) return null;
  const localizedItem = getLocalizedTemplate(item, locale);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${locale === "en" ? "Live Preview" : "লাইভ প্রিভিউ"} - ${localizedItem.title}`}
    >
      <div
        className="max-w-6xl w-full glass-panel rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Preview panel */}
        <div className="lg:col-span-7 bg-black/40 p-5 lg:p-0 flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="flex items-center justify-between mb-3 px-5 lg:px-0">
            <span className="text-[10px] font-semibold uppercase tracking-tighter text-gray-400">
              {locale === "en" ? "Live Preview" : "লাইভ প্রিভিউ"}
            </span>
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setDevice("desktop")}
                className={`p-1.5 rounded-lg transition-colors ${device === "desktop" ? "bg-white/15 text-white border border-white/20" : "text-gray-400 hover:text-white"}`}
                aria-label="Desktop view"
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDevice("mobile")}
                className={`p-1.5 rounded-lg transition-colors ${device === "mobile" ? "bg-white/15 text-white border border-white/20" : "text-gray-400 hover:text-white"}`}
                aria-label="Mobile view"
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center min-h-[320px] max-h-[520px] overflow-hidden rounded-2xl bg-black/30 border border-white/10 relative">
            <img
              src={item.thumbnail}
              alt={localizedItem.title}
              className={`w-full h-full object-cover transition-transform duration-700 ${device === "mobile" ? "max-w-[260px] max-h-[520px] rounded-xl" : ""}`}
              width={800}
              height={500}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "/brand/kroybd-logo.png";
              }}
            />
          </div>
        </div>

        {/* Info panel */}
        <div className="lg:col-span-5 p-8 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <span
              className="text-[10px] font-bold uppercase tracking-tighter px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "var(--accent)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              {getTierMeta(locale)[item.tier].label}{locale === "en" ? " tier" : " টিয়ার"}
            </span>
            <button onClick={onClose} className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors" aria-label={locale === "en" ? "Close" : "বন্ধ করুন"}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3 className="text-3xl font-bold text-white mt-5 tracking-tight">{localizedItem.title}</h3>
          <p className="text-3xl font-extrabold mt-3" style={{ color: "var(--accent)" }}>
            {formatPrice(item.priceBdt, locale)}
          </p>
          <p className="text-sm text-gray-400 mt-5 leading-relaxed">{localizedItem.description}</p>
          <p className="text-xs text-gray-500 mt-2 uppercase tracking-wider">{getCategoryLabel(item.category, locale)}</p>

          <ul className="space-y-2.5 mt-7">
            {localizedItem.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-gray-200">
                <Check className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-white/10">
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/15 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href={`/order?template=${item.slug}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{copy.order.orderNow}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
