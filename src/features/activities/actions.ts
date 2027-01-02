"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdministrator } from "@/lib/auth/authorization";
import {
  deleteAdminActivity,
  saveAdminActivity,
  setAdminActivityStatus,
} from "@/features/activities/mutations/admin-activities";
import {
  parseActivityFormData,
  type ActivityFormValues,
  type ActivityValidationError,
} from "@/features/activities/validation";
import { activityStatusSchema } from "@/features/activities/activity-schema";
import { localeSchema, uuidSchema } from "@/lib/validation/common";

export type ActivityActionState = {
  error?: ActivityValidationError | "slugTaken" | "categoryUnavailable" | "notFound";
  values?: ActivityFormValues;
};

function readLocale(formData: FormData): "my" | "en" | null {
  const parsed = localeSchema.safeParse(formData.get("locale"));
  return parsed.success ? parsed.data : null;
}

function readActivityId(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !value) return null;
  const parsed = uuidSchema.safeParse(value);
  return parsed.success ? parsed.data : false;
}

function revalidateActivityViews(locale: "my" | "en") {
  updateTag("public-activities");
  updateTag("activity-categories");
  revalidatePath(`/${locale}/admin/activities`);
  revalidatePath(`/${locale}/admin/dashboard`);
  revalidatePath(`/${locale}/activities`);
  revalidatePath(`/${locale}`);
}

export async function saveActivityAction(
  _previousState: ActivityActionState,
  formData: FormData,
): Promise<ActivityActionState> {
  const locale = readLocale(formData);
  if (!locale) return { error: "notFound" };
  await requireAdministrator(locale);

  const parsed = parseActivityFormData(formData);
  if (!parsed.success) return { error: parsed.error, values: parsed.values };

  const idValue = readActivityId(formData.get("id"));
  if (idValue === false) return { error: "notFound" };

  const result = await saveAdminActivity(locale, idValue, parsed.data);
  if (!result.success) return { error: result.error, values: parsed.values };

  revalidateActivityViews(locale);
  redirect(`/${locale}/admin/activities`);
}

export async function deleteActivityAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);
  const id = readActivityId(formData.get("id"));
  if (typeof id !== "string") redirect(`/${locale}/admin/activities`);

  const deleted = await deleteAdminActivity(locale, id);
  if (!deleted) redirect(`/${locale}/admin/activities?error=notFound`);
  revalidateActivityViews(locale);
  redirect(`/${locale}/admin/activities`);
}

export async function setActivityStatusAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);
  const id = readActivityId(formData.get("id"));
  const statusValue = formData.get("status");
  if (typeof id !== "string") redirect(`/${locale}/admin/activities`);
  const status = activityStatusSchema.safeParse(statusValue);
  if (!status.success) {
    redirect(`/${locale}/admin/activities`);
  }

  const result = await setAdminActivityStatus(locale, id, status.data);
  revalidateActivityViews(locale);
  const errorQuery = result.success ? "" : `?error=${result.error}`;
  redirect(`/${locale}/admin/activities${errorQuery}`);
}
