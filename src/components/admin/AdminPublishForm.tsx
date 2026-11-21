"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { slugify } from "@/lib/validators";
import { useLanguage } from "@/components/LanguageProvider";
import { MESSAGES } from "@/data/i18n";

export default function AdminPublishForm() {
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [tier, setTier] = useState("standard");
  const [category, setCategory] = useState("Portfolio");
  const [priceBdt, setPriceBdt] = useState("1490");
  const [descriptionBn, setDescriptionBn] = useState("");
  const [descriptionEn, setDescriptionEn] = useState("");
  const [htmlCode, setHtmlCode] = useState("");
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "ok" | "err"; msg: string }>({ type: "idle", msg: "" });

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading", msg: copy.admin.saving });
    try {
      const res = await fetch("/api/publish-template", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          tier,
          category,
          priceBdt: Number(priceBdt),
          descriptionBn,
          descriptionEn,
          sourceHtml: htmlCode || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(copy.admin.publishError);
      setStatus({
        type: "ok",
        msg: copy.admin.success.replace("{job}", data.screenshotJobId ?? (locale === "en" ? "run it manually" : "ম্যানুয়ালি চালান")),
      });
    } catch (err) {
      console.error("[admin publish] request failed:", err);
      setStatus({ type: "err", msg: err instanceof Error && err.message === copy.admin.publishError ? err.message : copy.admin.error });
    }
  };

  return (
    <form onSubmit={handlePublish} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          placeholder={copy.admin.titlePlaceholder}
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slug) setSlug(slugify(e.target.value));
          }}
          className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
        />
        <input
          required
          placeholder={copy.admin.slugPlaceholder}
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <select value={tier} onChange={(e) => setTier(e.target.value)} className="rounded-xl bg-black/60 border border-white/15 px-4 py-3 text-sm text-white">
          <option value="regular">Regular</option>
          <option value="standard">Standard</option>
          <option value="premium">Premium</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-xl bg-black/60 border border-white/15 px-4 py-3 text-sm text-white">
          <option>Portfolio</option>
          <option>Business</option>
          <option>Wedding</option>
          <option>Personal</option>
          <option>E-commerce</option>
        </select>
        <input required type="number" placeholder={copy.admin.pricePlaceholder} value={priceBdt} onChange={(e) => setPriceBdt(e.target.value)} className="rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          placeholder={copy.admin.banglaDescription}
          value={descriptionBn}
          onChange={(e) => setDescriptionBn(e.target.value)}
          className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
        />
        <input
          placeholder={copy.admin.englishDescription}
          value={descriptionEn}
          onChange={(e) => setDescriptionEn(e.target.value)}
          className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white"
        />
      </div>
      <textarea
        required
        rows={10}
        placeholder={copy.admin.htmlPlaceholder}
        value={htmlCode}
        onChange={(e) => setHtmlCode(e.target.value)}
        className="w-full font-mono text-xs rounded-xl bg-black/60 border border-white/15 p-4 text-emerald-300"
      />

      <button type="submit" disabled={status.type === "loading"} className="w-full py-3.5 rounded-xl font-bold text-sm" style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}>
        {status.type === "loading" ? copy.admin.publishing : copy.admin.publish}
      </button>

      {status.type !== "idle" && (
        <div className={`mt-5 p-4 rounded-xl text-sm flex items-center gap-2 ${status.type === "ok" ? "bg-emerald-500/15 text-emerald-300" : status.type === "err" ? "bg-red-500/15 text-red-300" : "bg-white/10 text-gray-200"}`}>
          {status.type === "ok" ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span>{status.msg}</span>
        </div>
      )}
    </form>
  );
}
