import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://kroybd.com";

  const routes: MetadataRoute.Sitemap = [
    { url: `${base}`, changeFrequency: "daily", priority: 1 },
    { url: `${base}/templates`, changeFrequency: "daily", priority: 0.8 },
    { url: `${base}/order`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/admin/login`, changeFrequency: "yearly", priority: 0.1 },
  ];

  try {
    const templates = await prisma.template.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true },
    });
    routes.push(
      ...templates.map((t) => ({
        url: `${base}/templates/${t.slug}`,
        lastModified: t.updatedAt,
        changeFrequency: "weekly",
        priority: 0.8,
      } as MetadataRoute.Sitemap[number]))
    );
  } catch {}

  return routes;
}
