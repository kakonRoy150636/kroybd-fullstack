"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, AlertCircle } from "lucide-react";
import { MESSAGES } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { locale } = useLanguage();
  const copy = MESSAGES[locale];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        setError(copy.login.invalidCredentials);
        return;
      }
      router.push("/admin");
    } catch (err) {
      console.error("[admin login] request failed:", err);
      setError(copy.login.failed);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4">
      <div className="glass-panel rounded-3xl p-8 w-full max-w-md shadow-2xl border border-white/15">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-7 h-7" style={{ color: "var(--accent)" }} />
          <h1 className="text-2xl font-bold text-white">{copy.login.title}</h1>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-sm text-red-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">{copy.login.email}</label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="admin@kroybd.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">{copy.login.password}</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl font-bold text-sm disabled:opacity-60 transition"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            {submitting ? copy.login.submitting : copy.login.submit}
          </button>
        </form>

        <p className="mt-6 text-xs text-gray-500 text-center">
          {copy.login.hint}
        </p>
      </div>
    </div>
  );
}
