import { NextResponse } from "next/server";
import { OrderStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { createOrderSchema } from "@/lib/validators";
import { buildWhatsAppOrderUrlWithSettings, sendTelegramOrderAlert } from "@/lib/notify";
import { audit } from "@/lib/audit";

async function nextOrderCode(): Promise<string> {
  const year = new Date().getFullYear();
  const counter = await prisma.counter.upsert({
    where: { name: `order-${year}` },
    update: { value: { increment: 1 } },
    create: { name: `order-${year}`, value: 1 },
  });
  return `KROY-${year}-${String(counter.value).padStart(4, "0")}`;
}

async function createOrderWithUniqueCode(data: any): Promise<any> {
  try {
    return await prisma.order.create({
      data: { orderCode: await nextOrderCode(), ...data },
    });
  } catch (err: any) {
    if (err?.code === "P2002") {
      // Rare race: increment once more and retry
      return prisma.order.create({ data: { orderCode: await nextOrderCode(), ...data } });
    }
    throw err;
  }
}

export async function GET(req: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const q = searchParams.get("q")?.trim();
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") ?? "40", 10)));
    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where: {
          ...(status && ["pending", "in_progress", "review", "live", "cancelled"].includes(status)
            ? { status: status as OrderStatus }
            : {}),
          ...(q
            ? {
                OR: [
                  { orderCode: { contains: q, mode: "insensitive" } },
                  { customerName: { contains: q, mode: "insensitive" } },
                  { whatsappNumber: { contains: q, mode: "insensitive" } },
                  { templateTitle: { contains: q, mode: "insensitive" } },
                ],
              }
            : {}),
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
        include: {
          template: { select: { slug: true, title: true, priceBdt: true } },
        },
      }),
      prisma.order.count({
        where: {
          ...(status && ["pending", "in_progress", "review", "live", "cancelled"].includes(status)
            ? { status: status as OrderStatus }
            : {}),
          ...(q
            ? {
                OR: [
                  { orderCode: { contains: q, mode: "insensitive" } },
                  { customerName: { contains: q, mode: "insensitive" } },
                  { whatsappNumber: { contains: q, mode: "insensitive" } },
                  { templateTitle: { contains: q, mode: "insensitive" } },
                ],
              }
            : {}),
        },
      }),
    ]);

    return NextResponse.json({ orders, count: total, page, limit, totalPages: Math.ceil(total / limit) });
  } catch (error) {
    console.error("[GET /api/orders]", error);
    return NextResponse.json({ error: "Failed to load orders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid order details", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    let templateId: string | null = null;
    let templateTitle = data.templateTitle || "Custom Design";
    let amountBdt: number | null = null;

    if (data.templateSlug) {
      const tpl = await prisma.template.findUnique({
        where: { slug: data.templateSlug },
        select: { id: true, title: true, priceBdt: true },
      });
      if (tpl) {
        templateId = tpl.id;
        templateTitle = tpl.title;
        amountBdt = tpl.priceBdt;
      }
    }

    const order = await createOrderWithUniqueCode({
      templateId,
      templateTitle,
      customerName: data.customerName,
      whatsappNumber: data.whatsappNumber,
      domainOption: data.domainOption,
      notes: data.notes || null,
      amountBdt,
      paymentMethod: data.paymentMethod || null,
      paymentTrxId: data.paymentTrxId || null,
    });

    await audit({
      entityType: "Order",
      entityId: order.id,
      action: "created",
      payload: { orderCode: order.orderCode, customerName: order.customerName, amountBdt: order.amountBdt },
    });

    await sendTelegramOrderAlert({
      orderCode: order.orderCode,
      templateTitle: order.templateTitle,
      customerName: order.customerName,
      whatsappNumber: order.whatsappNumber,
      amountBdt: order.amountBdt,
      domainOption: order.domainOption,
      notes: order.notes,
    });

    const whatsappUrl = await buildWhatsAppOrderUrlWithSettings({
      orderCode: order.orderCode,
      templateTitle: order.templateTitle,
      customerName: order.customerName,
      whatsappNumber: order.whatsappNumber,
      domainOption: order.domainOption,
      notes: order.notes,
    });

    return NextResponse.json(
      { ok: true, order, whatsappUrl },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/orders]", error);
    return NextResponse.json({ error: "Failed to submit order" }, { status: 500 });
  }
}
