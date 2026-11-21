import { prisma } from "@/lib/prisma";
import { mapDbTemplateToItem } from "@/lib/template-mapper";
import HomeClient from "@/components/home/HomeClient";

export const revalidate = 60;

export default async function HomePage() {
  const rows = await prisma.template.findMany({
    where: { isPublished: true, featured: true },
    orderBy: { createdAt: "desc" },
    take: 12,
  });
  const featuredItems = rows.map(mapDbTemplateToItem);

  return <HomeClient featuredItems={featuredItems} />;
}
