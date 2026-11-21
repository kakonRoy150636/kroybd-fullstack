import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { mapDbTemplateToItem } from "@/lib/template-mapper";
import CatalogView from "@/components/CatalogView";

export const revalidate = 60;

export default async function TemplatesPage() {
  const rows = await prisma.template.findMany({
    where: { isPublished: true },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take: 60,
  });
  const items = rows.map(mapDbTemplateToItem);

  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-4 py-20 text-gray-400">লোড হচ্ছে...</div>}>
      <CatalogView initialItems={items} />
    </Suspense>
  );
}
