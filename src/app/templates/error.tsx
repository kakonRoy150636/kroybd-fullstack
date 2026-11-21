"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { MESSAGES } from "@/data/i18n";

export default function TemplatesError({ error, reset }: { error: Error; reset: () => void }) {
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  return (
    <div className="max-w-6xl mx-auto px-4 py-20 text-center">
      <div className="glass-panel rounded-3xl p-10 inline-block">
        <p className="text-red-400 font-semibold mb-2">{copy.errors.problem}</p>
        <p className="text-gray-300 mb-6">{error.message}</p>
        <button onClick={() => reset()} className="px-6 py-2 rounded-xl text-sm font-semibold" style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}>
          {copy.errors.retry}
        </button>
        <Link href="/templates" className="mt-4 inline-block text-xs text-gray-400 underline underline-offset-4">
          {copy.errors.catalog}
        </Link>
      </div>
    </div>
  );
}
