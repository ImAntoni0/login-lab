"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/modules/auth/auth-client";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string>();
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(undefined);
    setIsPending(true);

    const { error } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/dashboard",
    });

    setIsPending(false);

    if (error) {
      setMessage("El correo o la contraseña no son válidos.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <form
      className="space-y-5"
      onSubmit={handleSubmit}
      aria-describedby={message ? "login-message" : undefined}
    >
      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="email">
          Correo electrónico
        </label>

        <input
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="password">
          Contraseña
        </label>

        <input
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      {message ? (
        <p id="login-message" className="text-sm text-rose-300" role="alert">
          {message}
        </p>
      ) : null}

      <button
        className="w-full rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Comprobando..." : "Iniciar sesión"}
      </button>
    </form>
  );
}
