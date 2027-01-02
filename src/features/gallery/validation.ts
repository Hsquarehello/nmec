import { slugFromTitle } from "@/lib/validation/common";
import {
  galleryAlbumFormSchema,
  type GalleryAlbumInput,
  type GalleryValidationError,
} from "@/features/gallery/gallery-schema";

export type { GalleryValidationError } from "@/features/gallery/gallery-schema";

export type GalleryAlbumFormValues = {
  titleMy: string;
  titleEn: string;
  slug: string;
  descriptionMy: string;
  descriptionEn: string;
  categoryId: string;
  status: "DRAFT" | "PUBLISHED";
};

export type GalleryValidationResult =
  | { success: true; data: GalleryAlbumInput; values: GalleryAlbumFormValues }
  | { success: false; error: GalleryValidationError; values: GalleryAlbumFormValues };

function formValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function parseGalleryAlbumFormData(
  formData: FormData,
): GalleryValidationResult {
  const titleMy = formValue(formData, "titleMy");
  const titleEn = formValue(formData, "titleEn");
  const slugValue = formValue(formData, "slug");
  const slug = slugValue || slugFromTitle(titleEn || titleMy);
  const descriptionMy = formValue(formData, "descriptionMy");
  const descriptionEn = formValue(formData, "descriptionEn");
  const categoryId = formValue(formData, "categoryId");
  const statusValue = formValue(formData, "status");
  const status = statusValue === "PUBLISHED" ? "PUBLISHED" : "DRAFT";

  const values: GalleryAlbumFormValues = {
    titleMy,
    titleEn,
    slug,
    descriptionMy,
    descriptionEn,
    categoryId,
    status,
  };

  const parsed = galleryAlbumFormSchema.safeParse({
    titleMy,
    titleEn,
    slug,
    descriptionMy,
    descriptionEn,
    categoryId,
    status,
  });

  if (!parsed.success) {
    const error = (parsed.error.issues[0]?.message ??
      "titleRequired") as GalleryValidationError;
    return { success: false, error, values };
  }

  return { success: true, data: parsed.data, values };
}
