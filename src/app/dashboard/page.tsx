import Link from "next/link";

import { requireSession } from "@/modules/auth/session";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default async function DashboardPage() {
  const currentSession = await requireSession();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <section className="mx-auto max-w-2xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Área privada
        </p>

        <h1 className="text-4xl font-bold">Dashboard</h1>

        <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
          <p className="text-slate-300">
            Sesión iniciada como:
          </p>

          <p className="mt-2 font-semibold text-cyan-300">
            {currentSession.user.email}
          </p>

          <p className="mt-4 text-sm text-slate-400">
            La sesión expira el{" "}
            {currentSession.session.expiresAt.toLocaleString("es-ES")}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            className="rounded-lg border border-cyan-400 px-4 py-2 text-sm font-medium text-cyan-300 hover:bg-cyan-400/10"
            href="/change-password"
          >
            Cambiar contraseña
          </Link>

          <SignOutButton />
        </div>
      </section>
    </main>
  );
}
