"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/config";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl("হ্যালো ক্রয় বিডি, আমার ওয়েবসাইট নিয়ে কথা বলতে চাই।")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Chat"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
      style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
