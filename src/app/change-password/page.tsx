import { ChangePasswordForm } from "@/components/auth/change-password-form";
import { requireSession } from "@/modules/auth/session";

export default async function ChangePasswordPage() {
  await requireSession();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <section className="mx-auto max-w-md space-y-8">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Cuenta
          </p>

          <h1 className="text-3xl font-bold">Cambiar contraseña</h1>

          <p className="text-slate-400">
            Después del cambio se cerrarán todas las sesiones y tendrás que
            iniciar sesión de nuevo.
          </p>
        </div>

        <ChangePasswordForm />
      </section>
    </main>
  );
}
