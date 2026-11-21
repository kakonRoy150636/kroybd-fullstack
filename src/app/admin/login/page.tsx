"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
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
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "ইমেইল অথবা পাসওয়ার্ড ভুল");
      router.push("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "লগইন ব্যর্থ হলো");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4">
      <div className="glass-panel rounded-3xl p-8 w-full max-w-md shadow-2xl border border-white/15">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-7 h-7" style={{ color: "var(--accent)" }} />
          <h1 className="text-2xl font-bold text-white">KROYBD অ্যাডমিন লগইন</h1>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-sm text-red-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1.5">ইমেইল ঠিকানা</label>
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
            <label className="block text-xs text-gray-400 mb-1.5">পাসওয়ার্ড</label>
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
            {submitting ? "লগইন হচ্ছে..." : "লগইন করুন"}
          </button>
        </form>

        <p className="mt-6 text-xs text-gray-500 text-center">
          ডিফল্ট লগইন .env ফাইলের ADMIN_EMAIL / ADMIN_PASSWORD থেকে নেওয়া হয়।
        </p>
      </div>
    </div>
  );
}
