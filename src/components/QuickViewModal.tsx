"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Monitor, Smartphone, Check, ExternalLink, ShoppingBag } from "lucide-react";
import { TemplateItem, TIER_META } from "@/data/templates";

interface Props {
  item: TemplateItem | null;
  onClose: () => void;
}

export function QuickViewModal({ item, onClose }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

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

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`লাইভ প্রিভিউ - ${item.title}`}
    >
      <div
        className="max-w-5xl w-full glass-panel rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lg:col-span-7 bg-black/50 p-4 flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-gray-400">লাইভ প্রিভিউ</span>
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setDevice("desktop")}
                className={`p-1.5 rounded-lg ${device === "desktop" ? "bg-white/15 text-white" : "text-gray-400"}`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDevice("mobile")}
                className={`p-1.5 rounded-lg ${device === "mobile" ? "bg-white/15 text-white" : "text-gray-400"}`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center min-h-[300px] max-h-[460px] overflow-auto rounded-2xl bg-black/40 border border-white/10">
            <img
              src={item.thumbnail}
              alt={item.title}
              className={`transition-all duration-300 ${device === "mobile" ? "w-60 rounded-xl" : "w-full"}`}
              width={800}
              height={500}
              loading="lazy"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "/brand/kroybd-logo.png";
              }}
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "var(--accent)" }}
              >
                {TIER_META[item.tier].label} টিয়ার • {item.category}
              </span>
              <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10" aria-label="বंद করুন">
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-2xl font-bold text-white mt-4">{item.title}</h3>
            <p className="text-2xl font-bold mt-2" style={{ color: "var(--accent)" }}>
              ৳{item.priceBdt.toLocaleString("bn-BD")}
            </p>
            <p className="text-sm text-gray-400 mt-3 leading-relaxed">{item.description}</p>

            <ul className="space-y-2.5 mt-5">
              {item.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-200">
                  <Check className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-white/10">
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/15 text-sm text-white hover:bg-white/10"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href={`/order?template=${item.slug}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>অর্ডার করুন</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
