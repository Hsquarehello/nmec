"use client";

import { useActionState, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  saveGalleryAlbumAction,
} from "@/features/gallery/actions";
import {
  parseGalleryAlbumFormData,
  type GalleryAlbumFormValues,
  type GalleryValidationError,
} from "@/features/gallery/validation";

type CategoryOption = {
  id: string;
  nameMy: string;
  nameEn: string | null;
};

type GalleryCopy = {
  newTitle: string;
  editTitle: string;
  formDescription: string;
  titleMy: string;
  titleEn: string;
  slug: string;
  slugHint: string;
  descriptionMy: string;
  descriptionEn: string;
  category: string;
  noCategory: string;
  status: string;
  draftOption: string;
  publishedOption: string;
  save: string;
  saving: string;
  cancel: string;
  mediaNotice: string;
  errors: Record<
    GalleryValidationError | "slugTaken" | "notFound" | "categoryUnavailable" | "imageLimit",
    string
  >;
};

export function AdminGalleryAlbumForm({
  locale,
  categories,
  copy,
  initialValues,
  albumId,
}: {
  locale: "my" | "en";
  categories: CategoryOption[];
  copy: GalleryCopy;
  initialValues: GalleryAlbumFormValues;
  albumId?: string;
}) {
  const [state, formAction, pending] =
    useActionState(saveGalleryAlbumAction, {});
  const [clientError, setClientError] =
    useState<GalleryValidationError | null>(null);
  const values = state.values ?? initialValues;

  function validateBeforeSubmit(event: React.FormEvent<HTMLFormElement>) {
    setClientError(null);
    const result = parseGalleryAlbumFormData(new FormData(event.currentTarget));
    if (!result.success) {
      event.preventDefault();
      setClientError(result.error);
    }
  }

  return (
    <form action={formAction} onSubmit={validateBeforeSubmit} className="grid gap-6">
      <input type="hidden" name="locale" value={locale} />
      {albumId && <input type="hidden" name="id" value={albumId} />}

      <div>
        <p className="section-index">{albumId ? copy.editTitle : copy.newTitle}</p>
        <p className="mt-2 text-sm text-[var(--nmec-muted)]">{copy.formDescription}</p>
      </div>

      {(state.error || clientError) && (
        <p role="alert" className="rounded-sm border border-red-300 bg-red-50 p-3 text-sm text-red-800">
          {copy.errors[
            (state.error || clientError) as
              | GalleryValidationError
              | "slugTaken"
              | "notFound"
              | "categoryUnavailable"
              | "imageLimit"
          ]}
        </p>
      )}

      <div className="grid gap-5 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-5 md:grid-cols-2 md:p-6">
        <label className="grid gap-2 text-sm font-bold" htmlFor="gallery-title-my">
          {copy.titleMy}
          <input id="gallery-title-my" name="titleMy" maxLength={160} defaultValue={values.titleMy} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="gallery-title-en">
          {copy.titleEn}
          <input id="gallery-title-en" name="titleEn" maxLength={160} defaultValue={values.titleEn} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold md:col-span-2" htmlFor="gallery-slug">
          {copy.slug}
          <input id="gallery-slug" name="slug" maxLength={120} pattern="[a-z0-9]+(-[a-z0-9]+)*" defaultValue={values.slug} aria-describedby="gallery-slug-hint" className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
          <span id="gallery-slug-hint" className="font-normal text-[var(--nmec-muted)]">{copy.slugHint}</span>
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="gallery-description-my">
          {copy.descriptionMy}
          <textarea id="gallery-description-my" name="descriptionMy" maxLength={10_000} rows={6} defaultValue={values.descriptionMy} className="rounded-sm border border-[var(--nmec-border)] bg-white px-3 py-2 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="gallery-description-en">
          {copy.descriptionEn}
          <textarea id="gallery-description-en" name="descriptionEn" maxLength={10_000} rows={6} defaultValue={values.descriptionEn} className="rounded-sm border border-[var(--nmec-border)] bg-white px-3 py-2 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="gallery-category">
          {copy.category}
          <select id="gallery-category" name="categoryId" defaultValue={values.categoryId} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal">
            <option value="">{copy.noCategory}</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {locale === "en" ? category.nameEn || category.nameMy : category.nameMy}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="gallery-status">
          {copy.status}
          <select id="gallery-status" name="status" defaultValue={values.status} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal">
            <option value="DRAFT">{copy.draftOption}</option>
            <option value="PUBLISHED">{copy.publishedOption}</option>
          </select>
        </label>
      </div>

      <p className="rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-4 text-sm text-[var(--nmec-muted)]">
        {copy.mediaNotice}
      </p>

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={pending} className="dark-button disabled:cursor-not-allowed disabled:opacity-60">
          {pending ? copy.saving : copy.save}
        </button>
        <Link href="/admin/gallery" className="outline-button inline-flex items-center">
          {copy.cancel}
        </Link>
      </div>
    </form>
  );
}
