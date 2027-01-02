import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { AdminGalleryAlbumForm } from "@/components/gallery/admin-gallery-album-form";
import { getAdminGalleryCategories } from "@/features/gallery/queries/admin-gallery";
import type { GalleryAlbumFormValues } from "@/features/gallery/validation";

export const instant = false;

export default async function NewAdminGalleryAlbumPage() {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();
  const [categories, copy] = await Promise.all([
    getAdminGalleryCategories(locale),
    Promise.resolve(locale === "my" ? my.Admin.gallery : en.Admin.gallery),
  ]);
  const initialValues: GalleryAlbumFormValues = {
    titleMy: "",
    titleEn: "",
    slug: "",
    descriptionMy: "",
    descriptionEn: "",
    categoryId: "",
    status: "DRAFT",
  };

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">{copy.newTitle}</h1>
      <AdminGalleryAlbumForm locale={locale} categories={categories} copy={copy} initialValues={initialValues} />
    </section>
  );
}
