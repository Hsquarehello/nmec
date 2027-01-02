"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdministrator } from "@/lib/auth/authorization";
import {
  deleteAdminGalleryAlbum,
  moveAdminGalleryImage,
  removeAdminGalleryImage,
  saveAdminGalleryAlbum,
  setAdminGalleryCover,
  setAdminGalleryStatus,
  updateAdminGalleryImage,
} from "@/features/gallery/mutations/admin-gallery";
import {
  galleryImageUpdateSchema,
  galleryStatusSchema,
} from "@/features/gallery/gallery-schema";
import {
  parseGalleryAlbumFormData,
  type GalleryAlbumFormValues,
  type GalleryValidationError,
} from "@/features/gallery/validation";
import { localeSchema, uuidSchema } from "@/lib/validation/common";

export type GalleryActionState = {
  error?:
    | GalleryValidationError
    | "slugTaken"
    | "notFound"
    | "categoryUnavailable"
    | "imageLimit";
  values?: GalleryAlbumFormValues;
};

function readLocale(formData: FormData) {
  const parsed = localeSchema.safeParse(formData.get("locale"));
  return parsed.success ? parsed.data : null;
}

function readId(formData: FormData, key: string) {
  const value = formData.get(key);
  const parsed = uuidSchema.safeParse(typeof value === "string" ? value : "");
  return parsed.success ? parsed.data : null;
}

function revalidateGalleryViews(locale: "my" | "en") {
  updateTag("public-gallery");
  revalidatePath(`/${locale}/admin/gallery`);
  revalidatePath(`/${locale}/admin/dashboard`);
  revalidatePath(`/${locale}/gallery`);
  revalidatePath(`/${locale}`);
}

export async function saveGalleryAlbumAction(
  _previousState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  const locale = readLocale(formData);
  if (!locale) return { error: "notFound" };
  await requireAdministrator(locale);

  const parsed = parseGalleryAlbumFormData(formData);
  if (!parsed.success) return { error: parsed.error, values: parsed.values };

  const idValue = formData.get("id");
  let id: string | null = null;
  if (typeof idValue === "string" && idValue) {
    const idParsed = uuidSchema.safeParse(idValue);
    if (!idParsed.success) return { error: "notFound", values: parsed.values };
    id = idParsed.data;
  }

  const result = await saveAdminGalleryAlbum(locale, id, parsed.data);
  if (!result.success) return { error: result.error, values: parsed.values };

  revalidateGalleryViews(locale);
  redirect(`/${locale}/admin/gallery`);
}

export async function deleteGalleryAlbumAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);
  const id = readId(formData, "id");
  if (!id) redirect(`/${locale}/admin/gallery`);

  const result = await deleteAdminGalleryAlbum(locale, id);
  revalidateGalleryViews(locale);
  redirect(
    result.success
      ? `/${locale}/admin/gallery`
      : `/${locale}/admin/gallery?error=${result.error}`,
  );
}

export async function setGalleryStatusAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);
  const id = readId(formData, "id");
  const status = galleryStatusSchema.safeParse(formData.get("status"));
  if (!id || !status.success) redirect(`/${locale}/admin/gallery`);

  const result = await setAdminGalleryStatus(locale, id, status.data);
  revalidateGalleryViews(locale);
  redirect(
    result.success
      ? `/${locale}/admin/gallery`
      : `/${locale}/admin/gallery?error=${result.error}`,
  );
}

export async function updateGalleryImageAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);
  const albumId = readId(formData, "albumId");
  const imageId = readId(formData, "imageId");
  if (!albumId || !imageId) redirect(`/${locale}/admin/gallery`);

  const text = (key: string) => {
    const value = formData.get(key);
    const normalized = typeof value === "string" ? value.trim() : "";
    return normalized || null;
  };
  const parsed = galleryImageUpdateSchema.safeParse({
    altTextMy: text("altTextMy"),
    altTextEn: text("altTextEn"),
    captionMy: text("captionMy"),
    captionEn: text("captionEn"),
  });
  if (!parsed.success) redirect(`/${locale}/admin/gallery/${albumId}/edit?error=imageInvalid`);

  await updateAdminGalleryImage(locale, albumId, imageId, parsed.data);
  revalidateGalleryViews(locale);
  redirect(`/${locale}/admin/gallery/${albumId}/edit`);
}

export async function setGalleryCoverAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);
  const albumId = readId(formData, "albumId");
  const imageId = readId(formData, "imageId");
  if (!albumId || !imageId) redirect(`/${locale}/admin/gallery`);

  await setAdminGalleryCover(locale, albumId, imageId);
  revalidateGalleryViews(locale);
  redirect(`/${locale}/admin/gallery/${albumId}/edit`);
}

export async function removeGalleryImageAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);
  const albumId = readId(formData, "albumId");
  const imageId = readId(formData, "imageId");
  if (!albumId || !imageId) redirect(`/${locale}/admin/gallery`);

  await removeAdminGalleryImage(locale, albumId, imageId);
  revalidateGalleryViews(locale);
  redirect(`/${locale}/admin/gallery/${albumId}/edit`);
}

export async function moveGalleryImageAction(formData: FormData) {
  const locale = readLocale(formData);
  if (!locale) redirect("/my/admin/login");
  await requireAdministrator(locale);
  const albumId = readId(formData, "albumId");
  const imageId = readId(formData, "imageId");
  const direction = formData.get("direction");
  if (!albumId || !imageId ||
    (direction !== "up" && direction !== "down")) {
    redirect(`/${locale}/admin/gallery`);
  }

  await moveAdminGalleryImage(locale, albumId, imageId, direction);
  revalidateGalleryViews(locale);
  redirect(`/${locale}/admin/gallery/${albumId}/edit`);
}
