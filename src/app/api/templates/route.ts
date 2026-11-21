import { NextResponse } from "next/server";
import { Prisma, TemplateTier, ScreenshotJob } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { createTemplateSchema, slugify } from "@/lib/validators";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const tier = searchParams.get("tier");
    const category = searchParams.get("category");
    const q = searchParams.get("q")?.trim();
    const featured = searchParams.get("featured");
    const includeUnpublished = searchParams.get("all") === "true";

    const admin = includeUnpublished ? await getAdminSession() : null;

    const where: Prisma.TemplateWhereInput = {};
    if (!admin) where.isPublished = true;
    if (tier && ["regular", "standard", "premium"].includes(tier)) {
      where.tier = tier as TemplateTier;
    }
    if (category && category !== "All") {
      where.category = { equals: category, mode: "insensitive" };
    }
    if (featured === "true") {
      where.featured = true;
    }
    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { category: { contains: q, mode: "insensitive" } },
        { descriptionBn: { contains: q, mode: "insensitive" } },
        { descriptionEn: { contains: q, mode: "insensitive" } },
      ];
    }

    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") ?? "40", 10)));
    const skip = (page - 1) * limit;

    const [templates, total] = await Promise.all([
      prisma.template.findMany({
        where,
        orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
        skip,
        take: limit,
        select: {
          id: true,
          slug: true,
          title: true,
          tier: true,
          category: true,
          priceBdt: true,
          descriptionBn: true,
          descriptionEn: true,
          featuresBn: true,
          featuresEn: true,
          accentColor: true,
          gradientCss: true,
          featured: true,
          isPublished: true,
          demoUrl: true,
          thumbnailUrl: true,
          views: true,
          createdAt: true,
        },
      }),
      prisma.template.count({ where }),
    ]);

    return NextResponse.json({ templates, count: total, page, limit, totalPages: Math.ceil(total / limit) });
  } catch (error) {
    console.error("[GET /api/templates]", error);
    return NextResponse.json({ error: "Failed to load templates" }, { status: 500 });
  }
}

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
    const existing = await prisma.template.findUnique({ where: { slug: baseSlug } });
    const finalSlug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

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
        gradientCss: data.gradientCss || "linear-gradient(135deg, #1e3a8a, #09090b)",
        featured: data.featured,
        isPublished: data.isPublished,
        demoUrl: data.demoUrl || `/api/templates/${finalSlug}/preview`,
        thumbnailUrl: data.thumbnailUrl || null,
        sourceHtml: data.sourceHtml || null,
      },
    });

    let screenshotJob: ScreenshotJob | null = null;
    if (data.sourceHtml && !data.thumbnailUrl) {
      screenshotJob = await prisma.screenshotJob.create({
        data: { templateId: template.id, status: "queued" },
      });
    }

    return NextResponse.json(
      { ok: true, template, screenshotJob },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/templates]", error);
    return NextResponse.json({ error: "Failed to create template" }, { status: 500 });
  }
}
