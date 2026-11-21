"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ShoppingBag, CheckCircle2 } from "lucide-react";

type TemplateOption = {
  id: string;
  slug: string;
  title: string;
  priceBdt: number;
};

function OrderContent() {
  const params = useSearchParams();
  const preSlug = params.get("template") || "";

  const [templates, setTemplates] = useState<TemplateOption[]>([]);
  const [selectedSlug, setSelectedSlug] = useState(preSlug);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [domainNeed, setDomainNeed] = useState("না, ফ্রি সাবডোমেইন চলবে");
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
        if (!res.ok) throw new Error("টেমপ্লেট তালিকা লোড করা যায়নি");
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
      });
    return () => {
      cancelled = true;
    };
  }, []);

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
      ? `${selectedTemplate.title} (৳${selectedTemplate.priceBdt})`
      : "কাস্টম ডিজাইন";

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateSlug: selectedSlug || undefined,
          templateTitle: tplTitle,
          customerName: name,
          whatsappNumber: phone,
          domainOption: domainNeed,
          notes: notes || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "অর্ডার তৈরি করা যায়নি");
      }

      setOrder({ orderCode: data.order.orderCode, whatsappUrl: data.whatsappUrl });
    } catch (err) {
      setError(err instanceof Error ? err.message : "কোনো সমস্যা হয়েছে");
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
              <span className="text-2xl font-bold text-white">অর্ডার কনফার্ম হয়েছে!</span>
            </div>
            <p className="text-gray-300">
              আপনার অর্ডার কোড <span className="font-mono font-bold text-white">#{order.orderCode}</span>।
              ২৪ ঘণ্টার কাউন্টডাউন শুরু হয়েছে।
            </p>
            <a
              href={order.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>WhatsApp-এ অর্ডার পাঠান →</span>
            </a>
            <button onClick={handleReset} className="text-sm text-gray-400 hover:text-white underline">
              নতুন অর্ডার করুন
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h1 className="text-2xl font-bold text-white">অর্ডার কনফার্ম করুন</h1>
            <p className="text-sm text-gray-400 mt-1 mb-6">
              তথ্য পূরণ করে অর্ডার সাবমিট করলে আমরা টেলিগ্রাম ও হোয়াটসঅ্যাপে নোটিফিকেশন পাবো। অর্ডার কোড পেয়ে WhatsApp-এ পাঠান।
            </p>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-sm text-red-300">{error}</div>
            )}

            <div>
              <label className="text-xs text-gray-300 block mb-1.5">পছন্দের টেমপ্লেট</label>
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="w-full rounded-xl bg-black/60 border border-white/15 px-4 py-3 text-sm text-white"
              >
                <option value="">কাস্টম ডিজাইন (নতুন করে বানাব)</option>
                {templates.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.title} — ৳{t.priceBdt}
                  </option>
                ))}
              </select>
            </div>
            <input
              required
              placeholder="আপনার নাম"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
            />
            <input
              required
              placeholder="WhatsApp / মোবাইল নম্বর"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
            />
            <div>
              <label className="text-xs text-gray-300 block mb-1.5">ডোমেইন ও হোস্টিং</label>
              <select value={domainNeed} onChange={(e) => setDomainNeed(e.target.value)} className="w-full rounded-xl bg-black/60 border border-white/15 px-4 py-3 text-sm text-white">
                <option>না, ফ্রি সাবডোমেইন চলবে</option>
                <option>হ্যাঁ, নতুন .com ডোমেইন লাগবে</option>
                <option>আমার নিজের ডোমেইন আছে</option>
              </select>
            </div>
            <textarea
              rows={4}
              placeholder="আপনার ব্যবসার নাম, কালার পছন্দ বা বিশেষ নির্দেশনা..."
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
              {submitting ? "অর্ডার সাবমিট হচ্ছে..." : "অর্ডার সাবমিট করুন →"}
            </button>
          </form>
        )}
      </div>

      <div className="lg:col-span-5 glass-panel rounded-3xl p-7 h-fit space-y-4">
        <h2 className="text-lg font-bold text-white">অর্ডার সামারি</h2>
        <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
          <p className="text-xs text-gray-400">নির্বাচিত প্যাকেজ</p>
          <p className="text-base font-bold text-white mt-1">{selectedTemplate ? selectedTemplate.title : "কাস্টম ওয়েবসাইট"}</p>
          <p className="text-xl font-extrabold mt-2" style={{ color: "var(--accent)" }}>
            {selectedTemplate ? `৳${selectedTemplate.priceBdt.toLocaleString("bn-BD")}` : "আলোচনা সাপেক্ষে"}
          </p>
        </div>
        <div className="text-xs text-gray-300 space-y-2 leading-relaxed">
          <p>• ডেলিভারি সময়: ২৪ ঘণ্টা (রেডিমেড টেমপ্লেট)</p>
          <p>• পেমেন্ট: বিকাশ / নগদ (৫০% অগ্রিম, ৫০% ডেলিভারির পর)</p>
          <p>• ফ্রি হাই-স্পিড হোস্টিং অন্তর্ভুক্ত</p>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-20 text-gray-400">লোড হচ্ছে...</div>}>
      <OrderContent />
    </Suspense>
  );
}
