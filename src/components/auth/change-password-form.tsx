"use client";

import { useActionState } from "react";

import {
  changePasswordAction,
  type ChangePasswordState,
} from "@/modules/auth/actions";

const initialState: ChangePasswordState = {};

export function ChangePasswordForm() {
  const [state, action, isPending] = useActionState(
    changePasswordAction,
    initialState,
  );

  return (
    <form className="space-y-5" action={action}>
      <div>
        <label
          className="mb-2 block text-sm font-medium"
          htmlFor="currentPassword"
        >
          Contraseña actual
        </label>

        <input
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
        />

        {state.errors?.currentPassword ? (
          <p className="mt-1 text-sm text-rose-300">
            {state.errors.currentPassword[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label
          className="mb-2 block text-sm font-medium"
          htmlFor="newPassword"
        >
          Nueva contraseña
        </label>

        <input
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
          id="newPassword"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />

        {state.errors?.newPassword ? (
          <p className="mt-1 text-sm text-rose-300">
            {state.errors.newPassword[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label
          className="mb-2 block text-sm font-medium"
          htmlFor="confirmPassword"
        >
          Repite la nueva contraseña
        </label>

        <input
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />

        {state.errors?.confirmPassword ? (
          <p className="mt-1 text-sm text-rose-300" role="alert">
            {state.errors.confirmPassword[0]}
          </p>
        ) : null}
      </div>

      {state.message ? (
        <p className="text-sm text-rose-300" role="alert">
          {state.message}
        </p>
      ) : null}

      <button
        className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Guardando..." : "Cambiar contraseña"}
      </button>
    </form>
  );
}
