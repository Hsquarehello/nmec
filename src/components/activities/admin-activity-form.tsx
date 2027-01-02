"use client";

import { useActionState, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  saveActivityAction,
  type ActivityActionState,
} from "@/features/activities/actions";
import {
  parseActivityFormData,
  type ActivityFormValues,
  type ActivityValidationError,
} from "@/features/activities/validation";

type ActivityCategoryOption = {
  id: string;
  nameMy: string;
  nameEn: string | null;
};

type ActivityCopy = {
  newTitle: string;
  editTitle: string;
  formDescription: string;
  titleMy: string;
  titleEn: string;
  slug: string;
  slugHint: string;
  summaryMy: string;
  summaryEn: string;
  descriptionMy: string;
  descriptionEn: string;
  date: string;
  participants: string;
  gradeLevel: string;
  category: string;
  selectCategory: string;
  status: string;
  draftOption: string;
  publishedOption: string;
  featured: string;
  mediaNotice: string;
  save: string;
  saving: string;
  cancel: string;
  errors: Record<NonNullable<ActivityActionState["error"]>, string>;
};

export function AdminActivityForm({
  locale,
  categories,
  copy,
  initialValues,
  activityId,
}: {
  locale: "my" | "en";
  categories: ActivityCategoryOption[];
  copy: ActivityCopy;
  initialValues: ActivityFormValues;
  activityId?: string;
}) {
  const [state, formAction, pending] = useActionState(saveActivityAction, {});
  const [clientError, setClientError] = useState<ActivityValidationError | null>(null);
  const values = state.values ?? initialValues;

  function validateBeforeSubmit(event: React.FormEvent<HTMLFormElement>) {
    setClientError(null);
    const result = parseActivityFormData(new FormData(event.currentTarget));
    if (!result.success) {
      event.preventDefault();
      setClientError(result.error);
    }
  }

  return (
    <form action={formAction} onSubmit={validateBeforeSubmit} className="grid gap-6">
      <input type="hidden" name="locale" value={locale} />
      {activityId && <input type="hidden" name="id" value={activityId} />}
      <div>
        <p className="section-index">{activityId ? copy.editTitle : copy.newTitle}</p>
        <p className="mt-2 text-sm text-[var(--nmec-muted)]">{copy.formDescription}</p>
      </div>

      {(state.error || clientError) && (
        <p role="alert" className="rounded-sm border border-red-300 bg-red-50 p-3 text-sm text-red-800">
          {copy.errors[(state.error || clientError) as NonNullable<ActivityActionState["error"]>]}
        </p>
      )}

      <div className="grid gap-5 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-5 md:grid-cols-2 md:p-6">
        <label className="grid gap-2 text-sm font-bold md:col-span-2" htmlFor="activity-title-my">
          {copy.titleMy}
          <input id="activity-title-my" name="titleMy" maxLength={160} defaultValue={values.titleMy} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold md:col-span-2" htmlFor="activity-title-en">
          {copy.titleEn}
          <input id="activity-title-en" name="titleEn" maxLength={160} defaultValue={values.titleEn ?? ""} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold md:col-span-2" htmlFor="activity-slug">
          {copy.slug}
          <input id="activity-slug" name="slug" maxLength={120} pattern="[a-z0-9]+(-[a-z0-9]+)*" defaultValue={values.slug} aria-describedby="activity-slug-hint" className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
          <span id="activity-slug-hint" className="font-normal text-[var(--nmec-muted)]">{copy.slugHint}</span>
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="activity-summary-my">
          {copy.summaryMy}
          <input id="activity-summary-my" name="summaryMy" maxLength={280} defaultValue={values.summaryMy ?? ""} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="activity-summary-en">
          {copy.summaryEn}
          <input id="activity-summary-en" name="summaryEn" maxLength={280} defaultValue={values.summaryEn ?? ""} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold md:col-span-2" htmlFor="activity-description-my">
          {copy.descriptionMy}
          <textarea id="activity-description-my" name="descriptionMy" maxLength={10_000} rows={7} defaultValue={values.descriptionMy} className="rounded-sm border border-[var(--nmec-border)] bg-white px-3 py-2 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold md:col-span-2" htmlFor="activity-description-en">
          {copy.descriptionEn}
          <textarea id="activity-description-en" name="descriptionEn" maxLength={10_000} rows={7} defaultValue={values.descriptionEn ?? ""} className="rounded-sm border border-[var(--nmec-border)] bg-white px-3 py-2 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="activity-date">
          {copy.date}
          <input id="activity-date" name="eventDate" type="date" defaultValue={values.eventDate} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="activity-category">
          {copy.category}
          <select id="activity-category" name="categoryId" required defaultValue={values.categoryId} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal">
            <option value="">{copy.selectCategory}</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {locale === "en" ? category.nameEn || category.nameMy : category.nameMy}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="activity-participants">
          {copy.participants}
          <input id="activity-participants" name="participants" maxLength={160} defaultValue={values.participants ?? ""} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="activity-grade-level">
          {copy.gradeLevel}
          <input id="activity-grade-level" name="gradeLevel" maxLength={160} defaultValue={values.gradeLevel ?? ""} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="activity-status">
          {copy.status}
          <select id="activity-status" name="status" defaultValue={values.status} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal">
            <option value="DRAFT">{copy.draftOption}</option>
            <option value="PUBLISHED">{copy.publishedOption}</option>
          </select>
        </label>
        <label className="flex items-center gap-3 text-sm font-semibold md:col-span-2">
          <input type="checkbox" name="isFeatured" defaultChecked={values.isFeatured} className="size-4 accent-[var(--nmec-forest)]" />
          {copy.featured}
        </label>
      </div>

      <p className="rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-4 text-sm text-[var(--nmec-muted)]">
        {copy.mediaNotice}
      </p>

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={pending || categories.length === 0} className="dark-button disabled:cursor-not-allowed disabled:opacity-60">
          {pending ? copy.saving : copy.save}
        </button>
        <Link href="/admin/activities" className="outline-button inline-flex items-center">
          {copy.cancel}
        </Link>
      </div>
    </form>
  );
}
