import { prisma } from "@/lib/prisma";

const FALLBACKS = {
  whatsapp_number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801700000000",
  bkash_number: "01700-000000",
  nagad_number: "01700-000000",
  default_theme: "emerald-coral",
  default_language: "bn",
} as const;

export type SiteSettingsKey = keyof typeof FALLBACKS;

export async function getSiteSettings(): Promise<Record<string, string>> {
  try {
    const rows = await prisma.siteSetting.findMany();
    const db = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    return { ...FALLBACKS, ...db };
  } catch {
    return { ...FALLBACKS };
  }
}

export async function getSetting(key: string, fallback = ""): Promise<string> {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key } });
    if (row?.value) return row.value;
  } catch {}
  return fallback;
}
