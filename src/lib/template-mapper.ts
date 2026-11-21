import { Template } from "@prisma/client";
import { TemplateItem } from "@/data/templates";

export function mapDbTemplateToItem(t: Template): TemplateItem {
  return {
    id: t.id,
    slug: t.slug,
    title: t.title,
    tier: (t.tier ?? "standard") as TemplateItem["tier"],
    category: (t.category ?? "Portfolio") as unknown as TemplateItem["category"],
    priceBdt: t.priceBdt,
    description: t.descriptionBn || t.descriptionEn || "",
    titleBn: t.title,
    titleEn: t.title,
    descriptionBn: t.descriptionBn,
    descriptionEn: t.descriptionEn,
    thumbnail: t.thumbnailUrl || "/brand/kroybd-logo.png",
    demoUrl: t.demoUrl || `/api/templates/${t.slug}/preview`,
    features: (t.featuresBn?.length ? t.featuresBn : t.featuresEn) ?? ["অন্যান্য"],
    featuresBn: t.featuresBn,
    featuresEn: t.featuresEn,
    featured: !!t.featured,
  };
}
