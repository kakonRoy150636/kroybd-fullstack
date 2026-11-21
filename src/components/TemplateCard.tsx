"use client";

import Link from "next/link";
import { Eye, ExternalLink } from "lucide-react";
import { formatPrice, getCategoryLabel, getLocalizedTemplate, getTierMeta, TemplateItem } from "@/data/templates";
import { useLanguage } from "@/components/LanguageProvider";
import { MESSAGES } from "@/data/i18n";

interface Props {
  item: TemplateItem;
  onQuickView: (item: TemplateItem) => void;
}

export function TemplateCard({ item, onQuickView }: Props) {
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  const localizedItem = getLocalizedTemplate(item, locale);

  return (
    <div className="group premium-card hover-lift cursor-pointer">
      <div className="relative h-56 overflow-hidden bg-black/40 border-b border-white/10 aspect-[16/9]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <img
          src={item.thumbnail}
          alt={localizedItem.title}
          className="w-full h-full hover-tilt-img object-cover"
          width={400}
          height={250}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/brand/kroybd-logo.png";
          }}
        />
        <span
          className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md uppercase tracking-tighter"
          style={{ backgroundColor: "rgba(0,0,0,0.7)", color: "var(--accent)", border: "1px solid rgba(255,255,255,0.12)" }}
        >
          {getTierMeta(locale)[item.tier].label}
        </span>
        <span className="absolute top-3 right-3 text-[10px] px-2.5 py-1 rounded-full bg-black/65 text-gray-200 border border-white/10 backdrop-blur-sm">
          {getCategoryLabel(item.category, locale)}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link href={`/templates/${item.slug}`} className="font-semibold text-white text-base hover:underline transition-colors line-clamp-1">
            {localizedItem.title}
          </Link>
          <span className="font-bold text-sm shrink-0" style={{ color: "var(--accent)" }}>
            {formatPrice(item.priceBdt, locale)}
          </span>
        </div>
        <p className="text-gray-400 text-xs mt-2 leading-relaxed line-clamp-2">{localizedItem.description}</p>

        <div className="grid grid-cols-2 gap-2.5 mt-auto pt-6">
          <button
            onClick={() => onQuickView(item)}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-medium border border-white/15 text-gray-200 hover:bg-white/10 hover:text-white transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{copy.catalog.quickView}</span>
          </button>
          <a
            href={item.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            <span>{copy.catalog.liveDemo}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
