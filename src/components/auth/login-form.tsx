"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { loginCredentialsSchema } from "@/lib/validation/auth";

export function LoginForm({
  locale,
  callbackUrl,
}: {
  locale: "my" | "en";
  callbackUrl: string;
}) {
  const copy = locale === "my" ? my.Admin.login : en.Admin.login;
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");

    const form = new FormData(event.currentTarget);
    const credentials = loginCredentialsSchema.safeParse({
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    });
    if (!credentials.success) {
      setPending(false);
      setError(copy.invalid);
      return;
    }

    const result = await signIn("credentials", {
      email: credentials.data.email,
      password: credentials.data.password,
      callbackUrl,
      redirect: false,
    });

    setPending(false);
    if (result?.error) {
      setError(copy.invalid);
      return;
    }
    if (result?.ok) {
      window.location.assign(callbackUrl);
    }
  }

  return (
    <section className="w-full max-w-md rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-6 shadow-sm md:p-8" aria-labelledby="admin-login-title">
      <p className="section-index">{copy.eyebrow}</p>
      <h1 id="admin-login-title" className="mt-3 text-3xl font-bold">{copy.title}</h1>
      <form className="mt-6 grid gap-5" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm font-bold" htmlFor="admin-email">
          {copy.email}
          <input id="admin-email" name="email" type="email" autoComplete="email" required maxLength={254} className="h-11 rounded-sm border border-[var(--nmec-border)] px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="admin-password">
          {copy.password}
          <input id="admin-password" name="password" type="password" autoComplete="current-password" required minLength={12} maxLength={1024} className="h-11 rounded-sm border border-[var(--nmec-border)] px-3 font-normal" />
        </label>
        {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
        <button type="submit" disabled={pending} className="dark-button h-11 disabled:cursor-not-allowed disabled:opacity-60">
          {pending ? copy.submitting : copy.submit}
        </button>
      </form>
    </section>
  );
}
