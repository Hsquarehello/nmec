"use client";

import { useActionState, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  saveCategoryAction,
} from "@/features/categories/actions";
import {
  parseCategoryFormData,
  type CategoryFormValues,
  type CategoryValidationError,
} from "@/features/categories/validation";

type CategoryCopy = {
  newTitle: string;
  editTitle: string;
  formDescription: string;
  nameMy: string;
  nameEn: string;
  slug: string;
  slugHint: string;
  active: string;
  save: string;
  saving: string;
  cancel: string;
  errors: Record<
    | CategoryValidationError
    | "slugTaken"
    | "notFound"
    | "categoryInUse",
    string
  >;
};

export function AdminCategoryForm({
  locale,
  copy,
  initialValues,
  categoryId,
}: {
  locale: "my" | "en";
  copy: CategoryCopy;
  initialValues: CategoryFormValues;
  categoryId?: string;
}) {
  const [state, formAction, pending] = useActionState(saveCategoryAction, {});
  const [clientError, setClientError] =
    useState<CategoryValidationError | null>(null);
  const values = state.values ?? initialValues;

  function validateBeforeSubmit(event: React.FormEvent<HTMLFormElement>) {
    setClientError(null);
    const result = parseCategoryFormData(new FormData(event.currentTarget));
    if (!result.success) {
      event.preventDefault();
      setClientError(result.error);
    }
  }

  return (
    <form
      action={formAction}
      onSubmit={validateBeforeSubmit}
      className="grid gap-6"
    >
      <input type="hidden" name="locale" value={locale} />
      {categoryId && <input type="hidden" name="id" value={categoryId} />}

      <div>
        <p className="section-index">
          {categoryId ? copy.editTitle : copy.newTitle}
        </p>
        <p className="mt-2 text-sm text-[var(--nmec-muted)]">
          {copy.formDescription}
        </p>
      </div>

      {(state.error || clientError) && (
        <p
          role="alert"
          className="rounded-sm border border-red-300 bg-red-50 p-3 text-sm text-red-800"
        >
          {copy.errors[
            (state.error || clientError) as
              | CategoryValidationError
              | "slugTaken"
              | "notFound"
          ]}
        </p>
      )}

      <div className="grid gap-5 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-5 md:grid-cols-2 md:p-6">
        <label
          className="grid gap-2 text-sm font-bold"
          htmlFor="category-name-my"
        >
          {copy.nameMy}
          <input
            id="category-name-my"
            name="nameMy"
            maxLength={160}
            defaultValue={values.nameMy}
            className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal"
          />
        </label>
        <label
          className="grid gap-2 text-sm font-bold"
          htmlFor="category-name-en"
        >
          {copy.nameEn}
          <input
            id="category-name-en"
            name="nameEn"
            maxLength={160}
            defaultValue={values.nameEn}
            className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal"
          />
        </label>
        <label
          className="grid gap-2 text-sm font-bold md:col-span-2"
          htmlFor="category-slug"
        >
          {copy.slug}
          <input
            id="category-slug"
            name="slug"
            maxLength={120}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            defaultValue={values.slug}
            aria-describedby="category-slug-hint"
            className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal"
          />
          <span
            id="category-slug-hint"
            className="font-normal text-[var(--nmec-muted)]"
          >
            {copy.slugHint}
          </span>
        </label>
        <label className="flex items-center gap-3 text-sm font-semibold md:col-span-2">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={values.isActive}
            className="size-4 accent-[var(--nmec-forest)]"
          />
          {copy.active}
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pending}
          className="dark-button disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? copy.saving : copy.save}
        </button>
        <Link
          href="/admin/categories"
          className="outline-button inline-flex items-center"
        >
          {copy.cancel}
        </Link>
      </div>
    </form>
  );
}
