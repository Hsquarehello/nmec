import { slugFromTitle } from "@/lib/validation/common";
import {
  categoryFormSchema,
  type CategoryInput,
  type CategoryValidationError,
} from "@/features/categories/category-schema";

export type { CategoryValidationError } from "@/features/categories/category-schema";

export type CategoryFormValues = {
  nameMy: string;
  nameEn: string;
  slug: string;
  isActive: boolean;
};

export type CategoryValidationResult =
  | { success: true; data: CategoryInput; values: CategoryFormValues }
  | { success: false; error: CategoryValidationError; values: CategoryFormValues };

function formValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function parseCategoryFormData(
  formData: FormData,
): CategoryValidationResult {
  const nameMy = formValue(formData, "nameMy");
  const nameEn = formValue(formData, "nameEn");
  const slugValue = formValue(formData, "slug");
  const slug = slugValue || slugFromTitle(nameEn || nameMy);
  const isActive = formData.get("isActive") === "on";

  const values: CategoryFormValues = {
    nameMy,
    nameEn,
    slug,
    isActive,
  };

  const parsed = categoryFormSchema.safeParse({
    nameMy,
    nameEn,
    slug,
    isActive,
  });

  if (!parsed.success) {
    const error = (parsed.error.issues[0]?.message ??
      "nameRequired") as CategoryValidationError;
    return { success: false, error, values };
  }

  return { success: true, data: parsed.data, values };
}
