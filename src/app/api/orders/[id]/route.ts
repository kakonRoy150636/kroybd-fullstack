import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateOrderSchema } from "@/lib/validators";
import { audit } from "@/lib/audit";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: { template: { select: { slug: true, title: true, priceBdt: true } } },
  });
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  return NextResponse.json({ order });
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = await req.json();
    const parsed = updateOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { session } = auth;
    const updated = await prisma.order.update({
      where: { id: params.id },
      data: parsed.data,
    });

    await audit({
      actorId: session?.userId ?? null,
      actor: session?.email ?? null,
      entityType: "Order",
      entityId: updated.id,
      action: "updated",
      payload: parsed.data,
    });

    return NextResponse.json({ ok: true, order: updated });
  } catch (error) {
    console.error("[PATCH /api/orders/[id]]", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    await prisma.order.delete({ where: { id: params.id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DELETE /api/orders/[id]]", error);
    return NextResponse.json({ error: "Failed to delete order" }, { status: 500 });
  }
}
