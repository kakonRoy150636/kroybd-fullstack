import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const template = await prisma.template.findUnique({
    where: { slug: params.slug },
    select: { title: true, sourceHtml: true, isPublished: true },
  });

  if (!template || !template.sourceHtml) {
    return new NextResponse("Preview not found", { status: 404 });
  }

  return new NextResponse(template.sourceHtml, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "sandbox allow-scripts; default-src 'self' 'unsafe-inline' https: data:;",
      "X-Frame-Options": "SAMEORIGIN",
    },
  });
}
