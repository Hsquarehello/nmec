"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdministrator } from "@/lib/auth/authorization";
import {
  deleteAdminCategory,
  saveAdminCategory,
} from "@/features/categories/mutations/admin-categories";
import {
  parseCategoryFormData,
  type CategoryFormValues,
  type CategoryValidationError,
} from "@/features/categories/validation";
import { localeSchema, uuidSchema } from "@/lib/validation/common";

export type CategoryActionState = {
  error?:
    | CategoryValidationError
    | "slugTaken"
    | "notFound"
    | "categoryInUse";
  dependentActivities?: number;
  values?: CategoryFormValues;
};

function readLocale(formData: FormData) {
  const parsed = localeSchema.safeParse(formData.get("locale"));
  return parsed.success ? parsed.data : null;
}

function readCategoryId(formData: FormData) {
  const parsed = uuidSchema.safeParse(formData.get("id"));
  return parsed.success ? parsed.data : null;
}

function revalidateCategoryViews(locale: "my" | "en") {
  updateTag("activity-categories");
  updateTag("public-activities");
  revalidatePath(`/${locale}/admin/categories`);
  revalidatePath(`/${locale}/admin/activities`);
  revalidatePath(`/${locale}/admin/dashboard`);
  revalidatePath(`/${locale}/activities`);
}

export async function saveCategoryAction(
  _previousState: CategoryActionState,
  formData: FormData,
): Promise<CategoryActionState> {
  const locale = readLocale(formData);
  if (!locale) return { error: "notFound" };
  await requireAdministrator(locale);

  const parsed = parseCategoryFormData(formData);
  if (!parsed.success) {
    return { error: parsed.error, values: parsed.values };
  }

  const idValue = formData.get("id");
  let id: string | null = null;
  if (typeof idValue === "string" && idValue) {
    const validatedId = uuidSchema.safeParse(idValue);
    if (!validatedId.success) return { error: "notFound", values: parsed.values };
    id = validatedId.data;
  }

  const result = await saveAdminCategory(locale, id, parsed.data);
  if (!result.success) {
    return {
      error: result.error,
      dependentActivities: result.dependentActivities,
      values: parsed.values,
    };
  }

  revalidateCategoryViews(locale);
  redirect(`/${locale}/admin/categories`);
}

export async function deleteCategoryAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);

  const id = readCategoryId(formData);
  if (!id) redirect(`/${locale}/admin/categories`);

  const result = await deleteAdminCategory(locale, id);
  revalidateCategoryViews(locale);
  if (!result.success) {
    const dependent =
      result.dependentActivities !== undefined
        ? `&count=${result.dependentActivities}`
        : "";
    redirect(
      `/${locale}/admin/categories?error=${result.error}${dependent}`,
    );
  }
  redirect(`/${locale}/admin/categories`);
}
