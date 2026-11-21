import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { UploadCloud, LogOut, CheckCircle2, AlertCircle } from "lucide-react";
import AdminPublishForm from "@/components/admin/AdminPublishForm";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <UploadCloud className="w-7 h-7" style={{ color: "var(--accent)" }} />
          <div>
            <h1 className="text-2xl font-bold text-white">KROYBD অটোমেটেড টেমপ্লেট পাবলিশার</h1>
            <p className="text-xs text-gray-400">
              কোড পেস্ট করে পাবলিশ করলে ডাটাবেজে সংরক্ষিত হবে ও স্ক্রিনশট জব তৈরি হবে।
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">{session.email} ({session.role})</span>
          <form action="/api/auth/logout" method="POST">
            <button type="submit" className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white underline underline-offset-2">
              <LogOut className="w-4 h-4" /> লগআউট
            </button>
          </form>
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-7">
        <AdminPublishForm />
      </div>
    </div>
  );
}
