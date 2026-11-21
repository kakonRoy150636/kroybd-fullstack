"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Palette, MessageCircle } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "./LanguageProvider";
import { BrandLogo } from "./BrandLogo";
import { buildWhatsAppUrl } from "@/data/config";
import { MESSAGES } from "@/data/i18n";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale } = useLanguage();
  const copy = MESSAGES[locale];
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/templates", label: copy.nav.templates },
    { href: "/#pricing", label: copy.nav.pricing },
    { href: "/#how-it-works", label: copy.nav.howItWorks },
    { href: "/#faq", label: copy.nav.faq },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4">
      <nav className="max-w-7xl mx-auto glass-navbar rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between shadow-2xl border border-white/10">
        <BrandLogo href="/" size="md" className="group" />

        <div className="hidden md:flex items-center gap-6 text-sm text-gray-300">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-white/80 hover:text-white hover:border-white/30 transition-colors"
          >
            {copy.nav.admin}
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <LanguageToggle locale={locale} setLocale={setLocale} copy={copy} />
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl border border-white/15 text-gray-200 hover:bg-white/10 transition-colors"
            title={copy.nav.changeTheme}
            aria-label={copy.nav.changeTheme}
          >
            <Palette className="w-4 h-4" style={{ color: "var(--accent)" }} />
            <span className="font-medium">{theme === "emerald" ? "Emerald" : "Coral-Blue"}</span>
          </button>

          <a
            href={buildWhatsAppUrl(copy.nav.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="font-semibold text-xs">WhatsApp</span>
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2.5 rounded-xl text-gray-200 hover:bg-white/10 transition-colors"
          aria-label={copy.nav.menu}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden max-w-7xl mx-auto mt-3 glass-panel rounded-2xl p-5 flex flex-col gap-4 text-sm shadow-2xl border border-white/10">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 rounded-xl text-gray-200 hover:bg-white/5 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="py-2 rounded-xl text-gray-200 hover:bg-white/5 hover:text-white transition-colors"
            >
              {copy.nav.adminPanel}
            </Link>
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <LanguageToggle locale={locale} setLocale={setLocale} copy={copy} />
            <button
              onClick={toggleTheme}
              className="flex items-center justify-between w-full py-2.5 rounded-xl border border-white/15 text-xs text-gray-200"
            >
              <span>{copy.nav.changeTheme}: {theme === "emerald" ? "Emerald" : "Coral-Blue"}</span>
              <Palette className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl(copy.nav.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-center text-xs font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function LanguageToggle({
  locale,
  setLocale,
  copy,
}: {
  locale: "en" | "bn";
  setLocale: (locale: "en" | "bn") => void;
  copy: (typeof MESSAGES)["en"] | (typeof MESSAGES)["bn"];
}) {
  return (
    <div
      role="group"
      aria-label={copy.common.language}
      className="inline-flex items-center gap-1 rounded-xl border border-white/15 p-1 text-xs"
    >
      {(["en", "bn"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLocale(option)}
          aria-pressed={locale === option}
          className={`rounded-lg px-2.5 py-1.5 transition-colors ${
            locale === option ? "bg-white/15 text-white" : "text-gray-400 hover:text-white"
          }`}
        >
          {option === "en" ? copy.common.english : copy.common.bangla}
        </button>
      ))}
    </div>
  );
}
