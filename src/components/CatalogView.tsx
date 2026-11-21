"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { getCategoryLabel, getLocalizedTemplate, getTierMeta, Tier, Category, TemplateItem } from "@/data/templates";
import { TemplateCard } from "@/components/TemplateCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { useLanguage } from "@/components/LanguageProvider";
import { MESSAGES } from "@/data/i18n";

export default function CatalogView({ initialItems }: { initialItems: TemplateItem[] }) {
  const params = useSearchParams();
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  const [query, setQuery] = useState(params.get("q") || "");
  const [tier, setTier] = useState<"all" | Tier>((params.get("tier") as Tier) || "all");
  const [cat, setCat] = useState<"All" | Category>((params.get("category") as Category) || "All");
  const [quickItem, setQuickItem] = useState<TemplateItem | null>(null);

  const items = useMemo(() => {
    return initialItems.filter((t) => {
      const okTier = tier === "all" || t.tier === tier;
      const okCat = cat === "All" || t.category === cat;
      const q = query.trim().toLowerCase();
      const localized = getLocalizedTemplate(t, locale);
      const okQ = !q || localized.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || localized.description.toLowerCase().includes(q);
      return okTier && okCat && okQ;
    });
  }, [initialItems, query, tier, cat, locale]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">{copy.catalog.title}</h1>
          <p className="text-sm text-gray-400 mt-1">{copy.catalog.subtitle.replace("{count}", String(items.length))}</p>
        </div>

        <div className="glass-panel rounded-xl px-3.5 py-2 flex items-center gap-2 w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.catalog.searchPlaceholder}
            className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {(["all", "regular", "standard", "premium"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTier(t)}
              className="px-4 py-2 rounded-xl text-xs font-semibold border transition"
              style={
                tier === t
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-text)", borderColor: "transparent" }
                  : { borderColor: "var(--border)", color: "#d1d5db" }
              }
            >
              {t === "all" ? copy.catalog.allTiers : getTierMeta(locale)[t].label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", "Portfolio", "Business", "Wedding", "Personal", "E-commerce"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 rounded-full text-xs border transition ${
                cat === c ? "bg-white text-black border-white font-semibold" : "border-white/15 text-gray-300"
              }`}
            >
              {c === "All" ? copy.catalog.allCategories : getCategoryLabel(c, locale)}
            </button>
          ))}
        </div>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <TemplateCard key={item.id} item={item} onQuickView={setQuickItem} />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center">
          <p className="text-lg font-semibold text-white">{copy.catalog.notFound}</p>
          <p className="text-sm text-gray-400 mt-1">{copy.catalog.emptyDescription}</p>
          <Link
            href="/order"
            className="inline-block mt-5 px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            {copy.catalog.customOrder}
          </Link>
        </div>
      )}

      <QuickViewModal item={quickItem} onClose={() => setQuickItem(null)} />
    </div>
  );
}
