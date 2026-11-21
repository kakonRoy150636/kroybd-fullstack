import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { UploadCloud, LogOut } from "lucide-react";
import AdminPublishForm from "@/components/admin/AdminPublishForm";
import { getServerLocale } from "@/lib/server-locale";
import { MESSAGES } from "@/data/i18n";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  const copy = MESSAGES[getServerLocale()];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <UploadCloud className="w-7 h-7" style={{ color: "var(--accent)" }} />
          <div>
            <h1 className="text-2xl font-bold text-white">{copy.admin.title}</h1>
            <p className="text-xs text-gray-400">
              {copy.admin.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">{session.email} ({session.role})</span>
          <form action="/api/auth/logout" method="POST">
            <button type="submit" className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white underline underline-offset-2">
              <LogOut className="w-4 h-4" /> {copy.admin.logout}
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
