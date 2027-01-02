"use client";

import type { FormEvent } from "react";
import { useFormStatus } from "react-dom";
import { removeGalleryImageAction } from "@/features/gallery/actions";

function RemoveButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="h-10 rounded-sm border border-red-300 px-3 text-sm font-bold text-red-800 hover:bg-red-50 disabled:opacity-60">
      {label}
    </button>
  );
}

export function RemoveGalleryImageForm({
  albumId,
  imageId,
  locale,
  label,
  confirmMessage,
}: {
  albumId: string;
  imageId: string;
  locale: "my" | "en";
  label: string;
  confirmMessage: string;
}) {
  function confirmRemove(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm(confirmMessage)) event.preventDefault();
  }

  return (
    <form action={removeGalleryImageAction} onSubmit={confirmRemove}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="albumId" value={albumId} />
      <input type="hidden" name="imageId" value={imageId} />
      <RemoveButton label={label} />
    </form>
  );
}
