import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 relative">
      <span className="pointer-events-none select-none font-display font-extrabold text-[150px] sm:text-[220px] text-white/[0.04] leading-none">
        404
      </span>
      <h1 className="text-3xl font-bold text-white -mt-12">পেজটি খুঁজে পাওয়া যায়নি</h1>
      <p className="text-sm text-gray-400 mt-2">আপনি যে লিংকে যেতে চাচ্ছেন তা সরানো হয়েছে বা ভুল।</p>
      <Link
        href="/"
        className="mt-6 px-6 py-3 rounded-xl text-sm font-semibold"
        style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
      >
        হোমপেজে ফিরে যান
      </Link>
    </div>
  );
}
