"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ShoppingBag, CheckCircle2 } from "lucide-react";
import { formatPrice, getLocalizedTemplate, INITIAL_TEMPLATES } from "@/data/templates";
import { useLanguage } from "@/components/LanguageProvider";
import { MESSAGES } from "@/data/i18n";

type TemplateOption = {
  id: string;
  slug: string;
  title: string;
  priceBdt: number;
};

function OrderContent() {
  const params = useSearchParams();
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  const preSlug = params.get("template") || "";

  const [templates, setTemplates] = useState<TemplateOption[]>([]);
  const [selectedSlug, setSelectedSlug] = useState(preSlug);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [domainNeed, setDomainNeed] = useState("free");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<{ orderCode: string; whatsappUrl: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedTemplate = templates.find((t) => t.slug === selectedSlug);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/templates", {
      cache: "no-store",
      headers: { Accept: "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error(copy.order.templateLoadError);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setTemplates(
          (data.templates || []).map((t: any) => ({
            id: t.id,
            slug: t.slug,
            title: t.title,
            priceBdt: t.priceBdt,
          }))
        );
      })
      .catch((err) => {
        console.error("[order page] template fetch failed:", err);
        if (!cancelled) setError(copy.order.templateLoadError);
      });
    return () => {
      cancelled = true;
    };
  }, [copy.order.templateLoadError]);

  const getTemplateTitle = (template: TemplateOption) => {
    const staticTemplate = INITIAL_TEMPLATES.find((item) => item.slug === template.slug);
    return staticTemplate ? getLocalizedTemplate(staticTemplate, locale).title : template.title;
  };

  const handleReset = () => {
    setOrder(null);
    setError(null);
    setName("");
    setPhone("");
    setNotes("");
    setSelectedSlug(preSlug);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const tplTitle = selectedTemplate
      ? `${getTemplateTitle(selectedTemplate)} (${formatPrice(selectedTemplate.priceBdt, locale)})`
      : copy.order.customDesign;

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateSlug: selectedSlug || undefined,
          templateTitle: tplTitle,
          customerName: name,
          whatsappNumber: phone,
          domainOption: domainNeed === "free" ? copy.order.freeSubdomain : domainNeed === "new" ? copy.order.newDomain : copy.order.existingDomain,
          notes: notes || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(copy.order.createOrderError);
      }

      setOrder({ orderCode: data.order.orderCode, whatsappUrl: data.whatsappUrl });
    } catch (err) {
      console.error("[order page] submission failed:", err);
      setError(err instanceof Error && err.message === copy.order.createOrderError ? err.message : copy.order.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 glass-panel rounded-3xl p-7">
        {order ? (
          <div className="space-y-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              <span className="text-2xl font-bold text-white">{copy.order.confirmed}</span>
            </div>
            <p className="text-gray-300">
              {copy.order.orderCode} <span className="font-mono font-bold text-white">#{order.orderCode}</span>.{" "}
              {copy.order.countdown}
            </p>
            <a
              href={order.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{copy.order.sendWhatsApp}</span>
            </a>
            <button onClick={handleReset} className="text-sm text-gray-400 hover:text-white underline">
              {copy.order.newOrder}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h1 className="text-2xl font-bold text-white">{copy.order.title}</h1>
            <p className="text-sm text-gray-400 mt-1 mb-6">
              {copy.order.instructions}
            </p>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-sm text-red-300">{error}</div>
            )}

            <div>
              <label className="text-xs text-gray-300 block mb-1.5">{copy.order.templateLabel}</label>
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="w-full rounded-xl bg-black/60 border border-white/15 px-4 py-3 text-sm text-white"
              >
                <option value="">{copy.order.customOption}</option>
                {templates.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {getTemplateTitle(t)} — {formatPrice(t.priceBdt, locale)}
                  </option>
                ))}
              </select>
            </div>
            <input
              required
              placeholder={copy.order.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
            />
            <input
              required
              placeholder={copy.order.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
            />
            <div>
              <label className="text-xs text-gray-300 block mb-1.5">{copy.order.domainLabel}</label>
              <select value={domainNeed} onChange={(e) => setDomainNeed(e.target.value)} className="w-full rounded-xl bg-black/60 border border-white/15 px-4 py-3 text-sm text-white">
                <option value="free">{copy.order.freeSubdomain}</option>
                <option value="new">{copy.order.newDomain}</option>
                <option value="existing">{copy.order.existingDomain}</option>
              </select>
            </div>
            <textarea
              rows={4}
              placeholder={copy.order.notesPlaceholder}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl font-bold text-sm disabled:opacity-60 transition"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              {submitting ? copy.order.submitting : copy.order.submit}
            </button>
          </form>
        )}
      </div>

      <div className="lg:col-span-5 glass-panel rounded-3xl p-7 h-fit space-y-4">
        <h2 className="text-lg font-bold text-white">{copy.order.summary}</h2>
        <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
          <p className="text-xs text-gray-400">{copy.order.selectedPackage}</p>
          <p className="text-base font-bold text-white mt-1">{selectedTemplate ? getTemplateTitle(selectedTemplate) : copy.order.customWebsite}</p>
          <p className="text-xl font-extrabold mt-2" style={{ color: "var(--accent)" }}>
            {selectedTemplate ? formatPrice(selectedTemplate.priceBdt, locale) : copy.order.negotiable}
          </p>
        </div>
        <div className="text-xs text-gray-300 space-y-2 leading-relaxed">
          <p>• {copy.order.delivery}</p>
          <p>• {copy.order.payment}</p>
          <p>• {copy.order.hosting}</p>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-20 text-gray-400">{copy.order.loading}</div>}>
      <OrderContent />
    </Suspense>
  );
}
