"use client";

import Link from "next/link";
import { Eye, ExternalLink } from "lucide-react";
import { TemplateItem, TIER_META } from "@/data/templates";

interface Props {
  item: TemplateItem;
  onQuickView: (item: TemplateItem) => void;
}

export function TemplateCard({ item, onQuickView }: Props) {
  return (
    <div className="group glass-panel rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-white/25">
      <div className="relative h-52 overflow-hidden bg-black/50 border-b border-white/10 aspect-[16/9]">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover hover-scroll-img"
          width={400}
          height={250}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/brand/kroybd-logo.png";
          }}
        />
        <span
          className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-md"
          style={{ backgroundColor: "rgba(0,0,0,0.65)", color: "var(--accent)", border: "1px solid rgba(255,255,255,0.12)" }}
        >
          {TIER_META[item.tier].label}
        </span>
        <span className="absolute top-3 right-3 text-[11px] px-2.5 py-1 rounded-full bg-black/65 text-gray-200 border border-white/10">
          {item.category}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/templates/${item.slug}`} className="font-semibold text-white text-base hover:underline">
            {item.title}
          </Link>
          <span className="font-bold text-sm shrink-0" style={{ color: "var(--accent)" }}>
            ৳{item.priceBdt.toLocaleString("bn-BD")}
          </span>
        </div>
        <p className="text-gray-400 text-xs mt-2 leading-relaxed flex-1">{item.description}</p>

        <div className="grid grid-cols-2 gap-2.5 mt-5">
          <button
            onClick={() => onQuickView(item)}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium border border-white/15 text-gray-200 hover:bg-white/10 transition"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
          <a
            href={item.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
