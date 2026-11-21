"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ArrowRight, Check, ChevronDown, Clock, Smartphone, Gauge, MessageCircle, CheckCircle2, AlertCircle, ShoppingBag } from "lucide-react";
import { TIER_META, Tier, TemplateItem, Category } from "@/data/templates";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_CONFIG } from "@/data/config";
import { TemplateCard } from "@/components/TemplateCard";
import { QuickViewModal } from "@/components/QuickViewModal";

export default function HomeClient({ featuredItems }: { featuredItems: TemplateItem[] }) {
  const router = useRouter();
  const [heroSearch, setHeroSearch] = useState("");
  const [activeCat, setActiveCat] = useState<"All" | Category>("All");
  const [quickItem, setQuickItem] = useState<TemplateItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [orderResult, setOrderResult] = useState<{ orderCode: string; whatsappUrl: string } | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [formState, setFormState] = useState({ name: "", phone: "", type: "Business Landing Page", budget: "৳১,৯৯০ - ৳৩,৫০০", details: "" });

  const filtered = activeCat === 'All'
    ? featuredItems
    : featuredItems.filter((t) => t.category === activeCat);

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
          templateTitle: "কাস্টম ডিজাইন",
          customerName: formState.name,
          whatsappNumber: formState.phone,
          domainOption: "কাস্টম ডিজাইন",
          notes: `ধরন: ${formState.type} | বাজেট: ${formState.budget} | বিস্তারিত: ${formState.details}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "অর্ডার তৈরি করা যায়নি");
      setOrderResult({ orderCode: data.order.orderCode, whatsappUrl: data.whatsappUrl });
    } catch (err) {
      setOrderError(err instanceof Error ? err.message : "কোনো সমস্যা হয়েছে");
    } finally {
      setOrderSubmitting(false);
    }
  };

  const handleOrderReset = () => {
    setOrderResult(null);
    setOrderError(null);
    setFormState({ name: "", phone: "", type: "Business Landing Page", budget: "৳১,৯৯০ - ৳৩,৫০০", details: "" });
  };

  return (
    <div className="relative">
      {/* Ambient Dual Glows */}
      <div
        className="pointer-events-none fixed top-0 left-0 w-[520px] h-[520px] rounded-full blur-[150px] -z-10"
        style={{ background: "var(--glow-left)" }}
      />
      <div
        className="pointer-events-none fixed top-20 right-0 w-[520px] h-[520px] rounded-full blur-[150px] -z-10"
        style={{ background: "var(--glow-right)" }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative max-w-6xl mx-auto px-4 pt-12 pb-20 text-center">
        <div className="pointer-events-none select-none absolute inset-x-0 top-6 flex justify-center -z-10">
          <span className="font-display font-extrabold text-[110px] sm:text-[180px] tracking-widest text-white/[0.03] leading-none">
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
          <span>২৪ ঘণ্টায় এক্সপ্রেস ডেলিভারি • ১০০% মোবাইল রেডি</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.18]"
        >
          মাত্র <span style={{ color: "var(--accent)" }}>২৪ ঘণ্টায়</span> আপনার ব্যবসার প্রফেশনাল ওয়েবসাইট
        </motion.h1>

        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mt-5 leading-relaxed">
          রেডিমেড প্রিমিয়াম টেমপ্লেট বাছাই করুন অথবা কাস্টম ডিজাইন অর্ডার করুন—কোনো ঝামেলা ছাড়াই আল্ট্রা-ফাস্ট ওয়েবসাইট পান।
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            <span>টেমপ্লেট দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/order"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white text-black hover:bg-gray-100 transition"
          >
            <span>কাস্টম অর্ডার করুন</span>
          </Link>
        </div>

        {/* Hero Frosted Search Bar */}
        <form onSubmit={handleHeroSearch} className="max-w-xl mx-auto mt-10">
          <div className="glass-panel rounded-2xl p-2 flex items-center gap-2">
            <Search className="w-5 h-5 text-gray-400 ml-3 shrink-0" />
            <input
              type="text"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              placeholder="টেমপ্লেট খুঁজুন (যেমন: Portfolio, Wedding, Business)..."
              className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 focus:outline-none py-2"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold shrink-0"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              খুঁজুন
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-3 text-xs text-gray-400">
            <span>জনপ্রিয়:</span>
            {["Portfolio", "Business", "Wedding", "E-commerce"].map((tag) => (
              <Link key={tag} href={`/templates?category=${tag}`} className="underline underline-offset-4 hover:text-white">
                {tag}
              </Link>
            ))}
          </div>
        </form>
      </section>

      {/* 2. INFINITE MARQUEE */}
      <div className="border-y border-white/10 py-4 overflow-hidden bg-white/[0.02]">
        <div className="animate-marquee gap-8 text-xs tracking-widest uppercase text-gray-400">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 pr-8">
              <span>পোর্টফোলিও</span><span>•</span>
              <span>বিজনেস ল্যান্ডিং পেজ</span><span>•</span>
              <span>ওয়েডিং ইনভিটেশন</span><span>•</span>
              <span>ই-কমার্স এক্সপ্রেস</span><span>•</span>
              <span>২৪ ঘণ্টায় ডেলিভারি</span><span>•</span>
              <span>৯৯+ স্পিড স্কোর</span><span>•</span>
              <span>হোয়াটসঅ্যাপ সাপোর্ট</span><span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. FEATURED TEMPLATES */}
      <section id="featured" className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              Featured Templates
            </p>
            <h2 className="text-3xl font-bold text-white mt-1">জনপ্রিয় টেমপ্লেটসমূহ</h2>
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
                {cat === "All" ? "সব" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <TemplateCard key={item.id} item={item} onQuickView={setQuickItem} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-panel text-sm font-medium text-white hover:bg-white/10 transition"
          >
            <span>সব টেমপ্লেট দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. PRICING TIERS */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>Pricing Plans</p>
          <h2 className="text-3xl font-bold text-white mt-1">আপনার বাজেট অনুযায়ী সেরা প্যাকেজ</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {(["regular", "standard", "premium"] as Tier[]).map((tier) => {
            const meta = TIER_META[tier];
            const isPopular = tier === "standard";
            return (
              <div
                key={tier}
                className="rounded-3xl p-7 flex flex-col justify-between transition"
                style={
                  isPopular
                    ? { background: "var(--card-active-bg)", border: "1.5px solid var(--card-active-border)" }
                    : { background: "rgba(17,24,39,0.68)", border: "1px solid var(--border)" }
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">{meta.label}</h3>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white text-black">
                      {meta.badge}
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold text-white mt-4">
                    {meta.priceFrom} <span className="text-xs font-normal text-gray-300">থেকে শুরু</span>
                  </p>
                  <p className="text-xs text-gray-300 mt-2">{meta.subtitle}</p>
                  <ul className="space-y-2.5 mt-6 text-sm text-gray-100">
                    {meta.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/templates?tier=${tier}`}
                  className="mt-8 block text-center py-3 rounded-xl text-sm font-semibold transition"
                  style={
                    isPopular
                      ? { backgroundColor: "var(--accent)", color: "var(--accent-text)" }
                      : { backgroundColor: "rgba(255,255,255,0.08)", color: "#ffffff" }
                  }
                >
                  {meta.label} টেমপ্লেট দেখুন
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. WHY CHOOSE KROY (BENTO GRID) */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>Why KROYBD</p>
          <h2 className="text-3xl font-bold text-white mt-1">কেন ক্রয় বিডি বেছে নেবেন?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 glass-panel rounded-3xl p-7 flex flex-col justify-between">
            <Clock className="w-8 h-8 mb-4" style={{ color: "var(--accent)" }} />
            <h3 className="text-xl font-bold text-white">২৪ ঘণ্টায় এক্সপ্রেস ডেলিভারি</h3>
            <p className="text-sm text-gray-400 mt-2">
              অর্ডার কনফার্ম করার মাত্র ২৪ ঘণ্টার মধ্যে আপনার টেক্সট, ছবি ও ডোমেইন সেটআপ করে সম্পূর্ণ লাইভ ওয়েবসাইট বুঝে নিন।
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-7">
            <Smartphone className="w-8 h-8 mb-4" style={{ color: "var(--accent-2)" }} />
            <h3 className="text-xl font-bold text-white">১০০% মোবাইল ফার্স্ট</h3>
            <p className="text-sm text-gray-400 mt-2">মোবাইল, ট্যাবলেট ও ডেস্কটপ—সব স্ক্রিনে নিখুঁত ভিউ।</p>
          </div>
          <div className="glass-panel rounded-3xl p-7">
            <Gauge className="w-8 h-8 mb-4" style={{ color: "var(--accent)" }} />
            <h3 className="text-xl font-bold text-white">৯৯/১০০ স্পিড স্কোর</h3>
            <p className="text-sm text-gray-400 mt-2">ভারী কোড ছাড়াই ১ সেকেন্ডের কম সময়ে পেজ লোড হয়।</p>
          </div>
          <div className="md:col-span-2 glass-panel rounded-3xl p-7 flex flex-col justify-between">
            <MessageCircle className="w-8 h-8 mb-4" style={{ color: "var(--accent-2)" }} />
            <h3 className="text-xl font-bold text-white">সরাসরি হোয়াটসঅ্যাপ সাপোর্ট ও বিকাশ/নগদ পেমেন্ট</h3>
            <p className="text-sm text-gray-400 mt-2">
              যেকোনো প্রয়োজনে সরাসরি কথা বলুন। {SITE_CONFIG.responseTime}—সহজ লোকাল পেমেন্ট সুবিধা।
            </p>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>How It Works</p>
          <h2 className="text-3xl font-bold text-white mt-1">মাত্র ৩টি সহজ ধাপে আপনার ওয়েবসাইট</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { num: "০১", title: "টেমপ্লেট বাছাই করুন", desc: "লাইভ ডেমো দেখে আপনার পছন্দের ডিজাইন সিলেক্ট করুন।" },
            { num: "০২", title: "কন্টেন্ট ও ছবি দিন", desc: "আপনার ব্যবসার তথ্য, লোগো ও ছবি ফর্ম বা হোয়াটসঅ্যাপে পাঠান।" },
            { num: "০৩", title: "২৪ ঘণ্টায় লাইভ", desc: "আমরা কাস্টমাইজ করে আপনার লাইভ ওয়েবসাইট ডেলিভারি দেব।" },
          ].map((s) => (
            <div key={s.num} className="glass-panel rounded-3xl p-7 relative">
              <span
                className="inline-flex items-center justify-center w-11 h-11 rounded-2xl font-bold text-sm mb-4"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
              >
                {s.num}
              </span>
              <h3 className="text-lg font-bold text-white">{s.title}</h3>
              <p className="text-sm text-gray-400 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ & CUSTOM ORDER FORM */}
      <section id="faq" className="max-w-6xl mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>FAQ</p>
          <h2 className="text-3xl font-bold text-white mt-1 mb-6">সাধারণ প্রশ্নোত্তর</h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={item.q} className="glass-panel rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-semibold text-white"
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
          <div className="glass-panel rounded-3xl p-7">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>Custom Request</p>
            <h3 className="text-2xl font-bold text-white mt-1">কাস্টম রিকোয়েস্ট পাঠান</h3>
            <p className="text-xs text-gray-400 mt-1 mb-6">{SITE_CONFIG.responseTime}</p>

            {orderResult ? (
              <div className="space-y-4 text-center p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  <span className="text-xl font-bold text-white">অর্ডার রেকর্ড হয়েছে!</span>
                </div>
                <p className="text-gray-300">
                  অর্ডার কোড <span className="font-mono font-bold text-white">#{orderResult.orderCode}</span>। আমরা শীঘ্রই হোয়াটসঅ্যাপে যোগাযোগ করব।
                </p>
                <a
                  href={orderResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>WhatsApp-এ পাঠান →</span>
                </a>
                <button onClick={handleOrderReset} className="text-sm text-gray-400 hover:text-white underline mt-3 inline-block">
                  নতুন রিকোয়েস্ট পাঠান
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="আপনার নাম"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-white/40"
                  />
                  <input
                    required
                    placeholder="WhatsApp / ফোন নম্বর"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-white/40"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    value={formState.type}
                    onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                    className="w-full rounded-xl bg-black/60 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none"
                  >
                    <option>Business Landing Page</option>
                    <option>Portfolio Website</option>
                    <option>Wedding Invitation</option>
                    <option>E-commerce Express</option>
                  </select>
                  <select
                    value={formState.budget}
                    onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                    className="w-full rounded-xl bg-black/60 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none"
                  >
                    <option>৳৭৯০ - ৳১,৫০০</option>
                    <option>৳১,৯৯০ - ৳৩,৫০০</option>
                    <option>৳৩,৫০০+</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  placeholder="আপনার ওয়েবসাইট সম্পর্কে বিস্তারিত লিখুন..."
                  value={formState.details}
                  onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-white/40"
                />
                <button
                  type="submit"
                  disabled={orderSubmitting}
                  className="w-full py-3.5 rounded-xl text-sm font-bold disabled:opacity-60 transition"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
                >
                  {orderSubmitting ? "সাবমিট হচ্ছে..." : "অর্ডার সাবমিট করুন →"}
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
