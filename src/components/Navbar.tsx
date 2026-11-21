"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Palette, MessageCircle } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/config";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <nav className="max-w-6xl mx-auto glass-panel rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between shadow-2xl">
        <Link href="/" className="flex items-center gap-2.5 group">
          <img
            src="/brand/kroybd-icon.png"
            alt="KROYBD"
            className="w-9 h-9 object-contain"
          />
          <div className="leading-tight">
            <span className="font-display font-bold tracking-tight text-white text-lg">
              KROY<span style={{ color: "#D4A853" }}>BD</span>
            </span>
            <span className="block text-[10px] text-gray-400 -mt-0.5">ক্রয় বিডি</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm text-gray-300">
          <Link href="/templates" className="hover:text-white transition">টেমপ্লেট</Link>
          <Link href="/#pricing" className="hover:text-white transition">প্রাইসিং</Link>
          <Link href="/#how-it-works" className="hover:text-white transition">কাজের ধাপ</Link>
          <Link href="/#faq" className="hover:text-white transition">FAQ</Link>
          <Link href="/admin" className="hover:text-white transition text-xs px-2.5 py-1 rounded-full border border-white/10">Admin</Link>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border border-white/15 text-gray-200 hover:bg-white/10 transition"
            title="থিম পরিবর্তন করুন"
          >
            <Palette className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
            <span>{theme === "emerald" ? "Emerald" : "Coral-Blue"}</span>
          </button>

          <a
            href={buildWhatsAppUrl("হ্যালো ক্রয় বিডি, আমি একটি ওয়েবসাইট তৈরি করতে চাই।")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl transition hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-gray-200 hover:bg-white/10"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 glass-panel rounded-2xl p-4 flex flex-col gap-3 text-sm">
          <Link href="/templates" onClick={() => setOpen(false)} className="py-1.5 text-gray-200">টেমপ্লেট ক্যাটালগ</Link>
          <Link href="/#pricing" onClick={() => setOpen(false)} className="py-1.5 text-gray-200">প্রাইসিং</Link>
          <Link href="/#how-it-works" onClick={() => setOpen(false)} className="py-1.5 text-gray-200">কাজের ধাপ</Link>
          <Link href="/order" onClick={() => setOpen(false)} className="py-1.5 text-gray-200">অর্ডার করুন</Link>
          <Link href="/admin" onClick={() => setOpen(false)} className="py-1.5 text-gray-200">Admin Panel</Link>
          <div className="flex gap-2 pt-2 border-t border-white/10">
            <button
              onClick={toggleTheme}
              className="flex-1 py-2 rounded-xl border border-white/15 text-xs text-gray-200"
            >
              থিম: {theme === "emerald" ? "Emerald" : "Coral-Blue"}
            </button>
            <a
              href={buildWhatsAppUrl("হ্যালো ক্রয় বিডি!")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 rounded-xl text-center text-xs font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
