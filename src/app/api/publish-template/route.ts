import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { createTemplateSchema, slugify } from "@/lib/validators";

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = await req.json();
    const parsed = createTemplateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const baseSlug = data.slug || slugify(data.title);
    const exists = await prisma.template.findUnique({ where: { slug: baseSlug } });
    const finalSlug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const template = await prisma.template.create({
      data: {
        slug: finalSlug,
        title: data.title,
        tier: data.tier,
        category: data.category,
        priceBdt: data.priceBdt,
        descriptionBn: data.descriptionBn,
        descriptionEn: data.descriptionEn || data.descriptionBn,
        featuresBn: data.featuresBn,
        featuresEn: data.featuresEn,
        accentColor: data.accentColor,
        gradientCss: data.gradientCss || "linear-gradient(135deg, #1d4ed8, #0f172a)",
        featured: data.featured,
        isPublished: true,
        demoUrl: data.demoUrl || `/api/templates/${finalSlug}/preview`,
        sourceHtml: data.sourceHtml || null,
      },
    });

    const job = await prisma.screenshotJob.create({
      data: { templateId: template.id, status: "queued" },
    });

    return NextResponse.json(
      {
        ok: true,
        template,
        screenshotJobId: job.id,
        previewUrl: `/api/templates/${template.slug}/preview`,
        message: "Template saved to database and screenshot job queued. Run `npm run worker:screenshots` to capture the thumbnail.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/publish-template]", error);
    return NextResponse.json({ error: "Publish failed" }, { status: 500 });
  }
}
