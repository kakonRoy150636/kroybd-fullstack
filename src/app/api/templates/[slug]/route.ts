import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateTemplateSchema } from "@/lib/validators";

export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const template = await prisma.template.findUnique({
      where: { slug: params.slug },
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
        updatedAt: true,
      },
    });
    if (!template) {
      return NextResponse.json({ error: "Template not found" }, { status: 404 });
    }

    await prisma.template.update({
      where: { id: template.id },
      data: { views: { increment: 1 } },
    });

    return NextResponse.json({ template });
  } catch (error) {
    console.error("[GET /api/templates/[slug]]", error);
    return NextResponse.json({ error: "Failed to load template" }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = await req.json();
    const parsed = updateTemplateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await prisma.template.update({
      where: { slug: params.slug },
      data: parsed.data,
    });
    return NextResponse.json({ ok: true, template: updated });
  } catch (error) {
    console.error("[PATCH /api/templates/[slug]]", error);
    return NextResponse.json({ error: "Failed to update template" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    await prisma.template.delete({ where: { slug: params.slug } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DELETE /api/templates/[slug]]", error);
    return NextResponse.json({ error: "Failed to delete template" }, { status: 500 });
  }
}
