import { requireAuth } from "@/lib/auth";
import AdminDashboard from "@/components/AdminDashboard";
import LogoutButton from "@/components/LogoutButton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard — Sesión Estratégica",
};

export default async function AdminPage() {
  const session = await requireAuth();

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 mb-0.5">
              Sesión Estratégica
            </p>
            <h1 className="text-lg font-bold text-slate-900">
              ¿A dónde queremos llegar?
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>Participantes votan en</span>
              <code className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-mono font-semibold">
                /vote
              </code>
            </div>
            <div className="flex items-center gap-2 border-l border-slate-100 pl-4">
              <span className="text-xs text-slate-400">{session.user.email}</span>
              <LogoutButton />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <AdminDashboard />
      </div>
    </main>
  );
}
