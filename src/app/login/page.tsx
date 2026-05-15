import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Acceso — Sesión Estratégica",
};

export default async function LoginPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) redirect("/admin");

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 mb-1">
            Sesión Estratégica
          </p>
          <h1 className="text-2xl font-bold text-slate-900">Panel de Administración</h1>
          <p className="mt-2 text-sm text-slate-500">Acceso restringido al equipo facilitador</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
