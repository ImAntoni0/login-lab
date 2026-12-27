import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <section className="mx-auto max-w-md space-y-8">
        <div className="space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            login-lab
          </p>

          <h1 className="text-3xl font-bold">Iniciar sesión</h1>

          <p className="text-slate-400">
            Introduce tus credenciales para acceder al laboratorio.
          </p>
        </div>

        <LoginForm />
      </section>
    </main>
  );
}
