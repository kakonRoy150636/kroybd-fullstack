import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { mapDbTemplateToItem } from "@/lib/template-mapper";
import { ExternalLink, ShoppingBag, ArrowLeft } from "lucide-react";
import { formatPrice, getCategoryLabel, getLocalizedTemplate, getTierMeta, INITIAL_TEMPLATES, TemplateItem } from "@/data/templates";
import { getServerLocale } from "@/lib/server-locale";
import { MESSAGES } from "@/data/i18n";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<import("next").Metadata> {
  const { slug } = await params;
  const copy = MESSAGES[getServerLocale()];
  return {
    title: `${slug.replace(/-/g, " ")} | ${copy.catalog.title}`,
    description: copy.catalog.subtitle.replace(/\s*\(\{count\}.*$/, ""),
    openGraph: {
      type: "website",
      images: [{ url: "/brand/kroybd-logo.png", width: 1200, height: 630, alt: "KROYBD Template" }],
    },
  };
}

export default async function TemplateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = getServerLocale();

  const row = await prisma.template.findUnique({ where: { slug } });

  if (!row) {
    // Fallback to static catalog if DB template is missing (e.g. seeded data not yet pushed)
    const item = INITIAL_TEMPLATES.find((t) => t.slug === slug);
    if (!item) return notFound();
    return renderDetail(item, locale);
  }

  await prisma.template.update({ where: { id: row.id }, data: { views: { increment: 1 } } });
  const item = mapDbTemplateToItem(row);

  return renderDetail(item, locale);
}

function renderDetail(item: TemplateItem, locale: ReturnType<typeof getServerLocale>) {
  const copy = MESSAGES[locale];
  const tierMeta = getTierMeta(locale);
  const localizedItem = getLocalizedTemplate(item, locale);
  const related = INITIAL_TEMPLATES.filter((t) => t.slug !== item.slug).slice(0, 3)
    .map((template) => getLocalizedTemplate(template, locale));

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link href="/templates" className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-white mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>{copy.errors.catalog}</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 glass-panel rounded-3xl p-4">
          <img
            src={item.thumbnail}
            alt={localizedItem.title}
            className="w-full rounded-2xl object-cover"
            width={900}
            height={560}
            loading="eager"
          />
        </div>

        <div className="lg:col-span-5 glass-panel rounded-3xl p-7 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10" style={{ color: "var(--accent)" }}>
              {tierMeta[item.tier]?.label || item.tier}{locale === "en" ? " tier" : " টিয়ার"} • {getCategoryLabel(item.category, locale)}
            </span>
            <h1 className="text-3xl font-bold text-white mt-4">{localizedItem.title}</h1>
            <p className="text-3xl font-extrabold mt-2" style={{ color: "var(--accent)" }}>
              {formatPrice(item.priceBdt, locale)}
            </p>
            <p className="text-sm text-gray-300 mt-3 leading-relaxed">{localizedItem.description}</p>
            <ul className="space-y-2.5 mt-6">
              {localizedItem.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-200">
                  <span>✓</span> <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-8">
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/15 text-sm text-white hover:bg-white/10"
            >
              <span>{copy.catalog.liveDemo}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href={`/order?template=${item.slug}`}
              className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{copy.order.orderNow}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-xl font-bold text-white mb-5">{locale === "en" ? "More Templates" : "আরও টেমপ্লেট দেখুন"}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {related.map((r: any) => (
            <Link key={r.id} href={`/templates/${r.slug}`} className="glass-panel rounded-2xl p-4 hover:border-white/25 transition">
              <h3 className="font-semibold text-white">{r.title}</h3>
              <p className="text-xs text-gray-400 mt-1">{r.description}</p>
              <p className="text-sm font-bold mt-3" style={{ color: "var(--accent)" }}>
                {formatPrice(r.priceBdt, locale)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
