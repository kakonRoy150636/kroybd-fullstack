import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function audit(params: {
  actorId?: string | null;
  actor?: string | null;
  entityType: string;
  entityId: string;
  action: string;
  payload?: Record<string, unknown>;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: params.actorId ?? null,
        actor: params.actor ?? null,
        entityType: params.entityType,
        entityId: params.entityId,
        action: params.action,
        payload: (params.payload ?? {}) as Prisma.InputJsonValue,
      },
    });
  } catch (err) {
    // Audit must never break the primary action
    console.error("[audit] failed to write log:", err);
  }
}
