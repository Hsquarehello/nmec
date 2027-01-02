"use client";

import type { FormEvent } from "react";
import { useFormStatus } from "react-dom";
import { deleteActivityAction } from "@/features/activities/actions";

function DeleteButton({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="rounded-sm border border-red-300 px-4 py-2 text-sm font-bold text-red-800 hover:bg-red-50 disabled:opacity-60">
      {pending ? pendingLabel : label}
    </button>
  );
}

export function DeleteActivityForm({
  id,
  locale,
  label,
  pendingLabel,
  confirmMessage,
}: {
  id: string;
  locale: "my" | "en";
  label: string;
  pendingLabel: string;
  confirmMessage: string;
}) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm(confirmMessage)) event.preventDefault();
  }

  return (
    <form action={deleteActivityAction} onSubmit={confirmDelete}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="locale" value={locale} />
      <DeleteButton label={label} pendingLabel={pendingLabel} />
    </form>
  );
}
