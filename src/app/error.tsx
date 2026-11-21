"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Locale, MESSAGES } from "@/data/i18n";

export default function RootError({ error, reset }: { error: Error; reset: () => void }) {
  const [locale, setLocale] = useState<Locale>("en");
  const copy = MESSAGES[locale];

  useEffect(() => {
    setLocale(document.cookie.split("; ").some((cookie) => cookie === "kroybd-locale=bn") ? "bn" : "en");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="glass-panel rounded-3xl p-10 text-center max-w-md border border-white/15">
        <p className="text-red-400 font-semibold mb-2">{copy.errors.problem}</p>
        <p className="text-gray-300 mb-6">{error.message}</p>
        <button
          onClick={() => reset()}
          className="px-6 py-2.5 rounded-xl text-sm font-semibold"
          style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
        >
          {copy.errors.retry}
        </button>
        <Link href="/" className="mt-4 inline-block text-xs text-gray-400 underline underline-offset-4">
          {copy.errors.home}
        </Link>
      </div>
    </div>
  );
}
