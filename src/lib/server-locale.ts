import { cookies } from "next/headers";
import type { Locale } from "@/data/i18n";

export function getServerLocale(): Locale {
  return cookies().get("kroybd-locale")?.value === "bn" ? "bn" : "en";
}
