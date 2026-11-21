import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const [
      totalTemplates,
      totalOrders,
      pendingOrders,
      liveOrders,
      paidRevenueAgg,
      recentOrders,
      queuedJobs,
    ] = await Promise.all([
      prisma.template.count(),
      prisma.order.count(),
      prisma.order.count({ where: { status: "pending" } }),
      prisma.order.count({ where: { status: "live" } }),
      prisma.order.aggregate({
        where: { paymentStatus: { in: ["advance_50", "paid"] } },
        _sum: { amountBdt: true },
      }),
      prisma.order.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          orderCode: true,
          customerName: true,
          whatsappNumber: true,
          templateTitle: true,
          amountBdt: true,
          status: true,
          paymentStatus: true,
          createdAt: true,
        },
      }),
      prisma.screenshotJob.count({ where: { status: "queued" } }),
    ]);

    return NextResponse.json({
      kpis: {
        totalTemplates,
        totalOrders,
        pendingOrders,
        liveOrders,
        revenueBdt: paidRevenueAgg._sum.amountBdt || 0,
        queuedScreenshotJobs: queuedJobs,
      },
      recentOrders,
    });
  } catch (error) {
    console.error("[GET /api/admin/stats]", error);
    return NextResponse.json({ error: "Failed to load admin stats" }, { status: 500 });
  }
}
