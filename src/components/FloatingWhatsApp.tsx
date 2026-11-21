"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/config";
import { useLanguage } from "@/components/LanguageProvider";
import { MESSAGES } from "@/data/i18n";

export function FloatingWhatsApp() {
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  return (
    <a
      href={buildWhatsAppUrl(copy.nav.whatsappMessage)}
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
