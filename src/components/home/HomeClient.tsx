"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ArrowRight, Check, ChevronDown, Clock, Smartphone, Gauge, MessageCircle, CheckCircle2, AlertCircle, ShoppingBag } from "lucide-react";
import { getCategoryLabel, getLocalizedTemplate, getTierMeta, Tier, TemplateItem, Category } from "@/data/templates";
import { getFaqItems } from "@/data/faq";
import { TemplateCard } from "@/components/TemplateCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { MESSAGES } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";

export default function HomeClient({ featuredItems }: { featuredItems: TemplateItem[] }) {
  const router = useRouter();
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  const tierMeta = getTierMeta(locale);
  const faqItems = getFaqItems(locale);
  const [heroSearch, setHeroSearch] = useState("");
  const [activeCat, setActiveCat] = useState<"All" | Category>("All");
  const [quickItem, setQuickItem] = useState<TemplateItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [orderResult, setOrderResult] = useState<{ orderCode: string; whatsappUrl: string } | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    type: "business",
    budget: "popular",
    details: "",
  });

  const filtered = (activeCat === "All" ? featuredItems : featuredItems.filter((t) => t.category === activeCat))
    .map((item) => getLocalizedTemplate(item, locale));

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/templates${heroSearch.trim() ? `?q=${encodeURIComponent(heroSearch.trim())}` : ""}`);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitting(true);
    setOrderError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateSlug: "",
          templateTitle: copy.order.customDesign,
          customerName: formState.name,
          whatsappNumber: formState.phone,
          domainOption: copy.order.customDesign,
          notes: `Type: ${formState.type} | Budget: ${formState.budget} | Details: ${formState.details}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(copy.order.createOrderError);
      setOrderResult({ orderCode: data.order.orderCode, whatsappUrl: data.whatsappUrl });
    } catch (err) {
      console.error("[home custom order] submission failed:", err);
      setOrderError(err instanceof Error && err.message === copy.order.createOrderError ? err.message : copy.order.genericError);
    } finally {
      setOrderSubmitting(false);
    }
  };

  const handleOrderReset = () => {
    setOrderResult(null);
    setOrderError(null);
    setFormState({
      name: "",
      phone: "",
      type: "business",
      budget: "popular",
      details: "",
    });
  };

  return (
    <div className="relative">
      {/* Ambient Dual Glows */}
      <div className="pointer-events-none fixed top-0 left-0 w-[600px] h-[600px] rounded-full blur-[180px] -z-10" style={{ background: "var(--glow-left)" }} />
      <div className="pointer-events-none fixed top-24 right-0 w-[600px] h-[600px] rounded-full blur-[180px] -z-10" style={{ background: "var(--glow-right)" }} />

      {/* 1. HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 pt-16 pb-24 text-center">
        <div className="pointer-events-none select-none absolute inset-x-0 top-8 flex justify-center -z-10">
          <span className="font-display font-extrabold text-[120px] sm:text-[220px] tracking-widest text-white/[0.025] leading-none">
            KROYBD
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-medium mb-6"
          style={{ color: "var(--accent)" }}
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "var(--accent)" }} />
          <span>{copy.home.deliveryBadge}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="text-4xl sm:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.15] text-balance"
        >
          {locale === "bn" ? (
            <>
              <span style={{ color: "var(--accent)" }}>{copy.home.heroTitleAccent}</span> {copy.home.heroTitleStart}
            </>
          ) : (
            <>
              {copy.home.heroTitleStart} <span style={{ color: "var(--accent)" }}>{copy.home.heroTitleAccent}</span>
            </>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          {copy.home.heroDescription}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-10"
        >
          <Link
            href="/templates"
            className="btn-primary"
          >
            <span>{copy.home.browseTemplates}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/order"
            className="btn-ghost"
          >
            <span>{copy.home.customOrderButton}</span>
          </Link>
        </motion.div>

        {/* Hero Frosted Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="max-w-xl mx-auto mt-14"
        >
          <form onSubmit={handleHeroSearch} className="glass-panel rounded-2xl p-2 flex items-center gap-2">
            <Search className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              type="text"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              placeholder={copy.home.searchPlaceholder}
              className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 focus:outline-none py-2.5"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold shrink-0"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              {copy.home.search}
            </button>
          </form>
          <div className="flex flex-wrap justify-center gap-3 mt-4 text-xs text-gray-500">
            <span className="font-medium text-gray-300">{copy.home.popular}</span>
            {[
              { tag: "Portfolio", label: copy.home.portfolio },
              { tag: "Business", label: copy.home.business },
              { tag: "Wedding", label: copy.home.wedding },
              { tag: "E-commerce", label: copy.home.ecommerce },
            ].map(({ tag, label }) => (
              <Link key={tag} href={`/templates?category=${tag}`} className="underline underline-offset-4 hover:text-white transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. INFINITE MARQUEE */}
      <div className="border-y border-white/10 py-5 overflow-hidden bg-white/[0.02]">
        <div className="animate-marquee gap-8 text-xs tracking-widest uppercase text-gray-400">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 pr-8">
              <span>{copy.home.marqueePortfolio}</span><span>•</span>
              <span>{copy.home.marqueeBusiness}</span><span>•</span>
              <span>{copy.home.marqueeWedding}</span><span>•</span>
              <span>{copy.home.marqueeEcommerce}</span><span>•</span>
              <span>{copy.home.marqueeDelivery}</span><span>•</span>
              <span>{copy.home.marqueeSpeed}</span><span>•</span>
              <span>{copy.home.marqueeSupport}</span><span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. FEATURED TEMPLATES */}
      <section id="featured" className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              {copy.home.featuredEyebrow}
            </p>
            <h2 className="text-3xl font-bold text-white mt-2 tracking-tight">{copy.home.featuredTitle}</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "Portfolio", "Business", "Wedding", "Personal", "E-commerce"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium transition border"
                style={
                  activeCat === cat
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-text)", borderColor: "transparent" }
                    : { borderColor: "var(--border)", color: "#d1d5db" }
                }
              >
                {getCategoryLabel(cat, locale)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <TemplateCard key={item.id} item={item} onQuickView={setQuickItem} />
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-panel text-sm font-medium text-white hover:bg-white/10 transition-colors"
          >
            <span>{copy.home.allTemplates}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. PRICING TIERS */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            {copy.home.pricingEyebrow}
          </p>
          <h2 className="text-3xl font-bold text-white mt-2 tracking-tight">{copy.home.pricingTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {(["regular", "standard", "premium"] as Tier[]).map((tier) => {
            const meta = tierMeta[tier];
            const isPopular = tier === "standard";
            return (
              <div
                key={tier}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${isPopular
                  ? `bg-gradient-to-b from-white/5 via-transparent to-transparent border-1.5 border-white/20 shadow-[0_0_40px_rgba(255,97,72,0.12)]`
                  : `bg-white/4 border border-white/10`}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xl font-bold text-white">{meta.label}</h3>
                    <span className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-white text-black">
                      {meta.badge}
                    </span>
                  </div>
                  <p className="text-4xl font-extrabold text-white mt-1">
                    {meta.priceFrom} <span className="text-sm font-normal text-gray-400">{copy.home.startingAt}</span>
                  </p>
                  <p className="text-sm text-gray-300 mt-3">{meta.subtitle}</p>
                  <ul className="space-y-3 mt-8 text-sm text-gray-200">
                    {meta.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <Check className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/templates?tier=${tier}`}
                  className={`mt-10 block text-center py-3.5 rounded-xl text-sm font-semibold transition-colors ${isPopular
                    ? "bg-white text-black"
                    : "bg-white/5 text-white hover:bg-white/10 border border-white/10"}`}
                >
                  {copy.home.viewTierTemplates.replace("{tier}", meta.label)}
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. WHY CHOOSE KROY (BENTO GRID) */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            {copy.home.whyEyebrow}
          </p>
          <h2 className="text-3xl font-bold text-white mt-2 tracking-tight">{copy.home.whyTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 glass-panel rounded-3xl p-8 flex flex-col justify-between hover-lift">
            <div>
              <Clock className="w-8 h-8 mb-5" style={{ color: "var(--accent)" }} />
              <h3 className="text-xl font-bold text-white">{copy.home.expressTitle}</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                {copy.home.expressDescription}
              </p>
            </div>
          </div>
          <div className="glass-panel rounded-3xl p-8 hover-lift">
            <div>
              <Smartphone className="w-8 h-8 mb-5" style={{ color: "var(--accent-2)" }} />
              <h3 className="text-xl font-bold text-white">{copy.home.mobileTitle}</h3>
              <p className="text-sm text-gray-400 mt-2">{copy.home.mobileDescription}</p>
            </div>
          </div>
          <div className="glass-panel rounded-3xl p-8 hover-lift">
            <div>
              <Gauge className="w-8 h-8 mb-5" style={{ color: "var(--accent)" }} />
              <h3 className="text-xl font-bold text-white">{copy.home.speedTitle}</h3>
              <p className="text-sm text-gray-400 mt-2">{copy.home.speedDescription}</p>
            </div>
          </div>
          <div className="md:col-span-2 glass-panel rounded-3xl p-8 flex flex-col justify-between hover-lift">
            <div>
              <MessageCircle className="w-8 h-8 mb-5" style={{ color: "var(--accent-2)" }} />
              <h3 className="text-xl font-bold text-white">{copy.home.supportTitle}</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                {copy.home.supportDescription.replace("{responseTime}", copy.home.responseTime)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            {copy.home.howEyebrow}
          </p>
          <h2 className="text-3xl font-bold text-white mt-2 tracking-tight">{copy.home.howTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            { num: locale === "bn" ? "০১" : "01", title: copy.home.stepOneTitle, desc: copy.home.stepOneDescription },
            { num: locale === "bn" ? "০২" : "02", title: copy.home.stepTwoTitle, desc: copy.home.stepTwoDescription },
            { num: locale === "bn" ? "০৩" : "03", title: copy.home.stepThreeTitle, desc: copy.home.stepThreeDescription },
          ].map((s) => (
            <div key={s.num} className="glass-panel rounded-3xl p-8 relative group hover-lift">
              <span
                className="inline-flex items-center justify-center w-12 h-12 rounded-2xl font-bold text-sm mb-5 shadow-lg"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)", boxShadow: `0 0 20px ${"var(--accent)"}` }}
              >
                {s.num}
              </span>
              <h3 className="text-lg font-bold text-white">{s.title}</h3>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ & CUSTOM ORDER FORM */}
      <section id="faq" className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <div className="space-y-3">
            {faqItems.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={item.q} className="glass-panel rounded-2xl overflow-hidden hover-lift border">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-semibold text-white hover:bg-white/5 transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div id="order-form" className="lg:col-span-6">
          <div className="glass-panel rounded-3xl p-8">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              {copy.home.customRequestEyebrow}
            </p>
            <h3 className="text-2xl font-bold text-white mt-2">{copy.home.customRequestTitle}</h3>
            <p className="text-xs text-gray-400 mt-1 mb-7">{copy.home.responseTime}</p>

            {orderResult ? (
              <div className="space-y-4 text-center p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                  <span className="text-xl font-bold text-white">{copy.home.orderRecorded}</span>
                </div>
                <p className="text-gray-300 mb-4">
                  {copy.home.orderRecordedDescription.replace("{orderCode}", `#${orderResult.orderCode}`)}
                </p>
                <a
                  href={orderResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-block w-auto"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{copy.home.sendOnWhatsApp}</span>
                </a>
                <button onClick={handleOrderReset} className="mt-4 inline-block text-sm text-gray-400 hover:text-white underline transition-colors">
                  {copy.home.newRequest}
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder={copy.home.namePlaceholder}
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm focus:border-white/40 transition-colors"
                  />
                  <input
                    required
                    placeholder={copy.home.phonePlaceholder}
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm focus:border-white/40 transition-colors"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    value={formState.type}
                    onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm focus:border-white/40 transition-colors"
                  >
                    <option value="business">{copy.home.businessLanding}</option>
                    <option value="portfolio">{copy.home.portfolioWebsite}</option>
                    <option value="wedding">{copy.home.weddingInvitation}</option>
                    <option value="ecommerce">{copy.home.ecommerceExpress}</option>
                  </select>
                  <select
                    value={formState.budget}
                    onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm focus:border-white/40 transition-colors"
                  >
                    <option value="starter">{copy.home.budgetStarter}</option>
                    <option value="popular">{copy.home.budgetPopular}</option>
                    <option value="premium">{copy.home.budgetPremium}</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder={copy.home.detailsPlaceholder}
                  value={formState.details}
                  onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                  className="glass-input w-full rounded-xl px-4 py-3 text-sm focus:border-white/40 transition-colors"
                />
                {orderError && (
                  <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-sm text-red-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>{orderError}</span>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={orderSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold text-sm disabled:opacity-60 transition-all"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
                >
                  {orderSubmitting ? copy.home.submitting : copy.home.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <QuickViewModal item={quickItem} onClose={() => setQuickItem(null)} />
    </div>
  );
}
