"use client";

import { useActionState } from "react";
import { loginAction } from "./login.action";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <form action={formAction} className="w-full max-w-md space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm text-secondary mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className="w-full rounded-lg border border-secondary/40 bg-default px-4 py-3 text-contrast"
          placeholder="admin@routes.local"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm text-secondary mb-1">
          Senha
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-lg border border-secondary/40 bg-default px-4 py-3 text-contrast"
        />
      </div>

      {state?.error && (
        <p className="text-error text-sm" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-main text-primary font-bold py-3 disabled:opacity-60"
      >
        {isPending ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
