"use client";

import { signOut } from "next-auth/react";

export function LogoutButton({
  locale,
  label,
}: {
  locale: "my" | "en";
  label: string;
}) {
  return (
    <button
      type="button"
      className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)]"
      onClick={() => signOut({ callbackUrl: `/${locale}` })}
    >
      {label}
    </button>
  );
}
