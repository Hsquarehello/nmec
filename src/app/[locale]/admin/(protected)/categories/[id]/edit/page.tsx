import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { AdminCategoryForm } from "@/components/categories/admin-category-form";
import { DeleteCategoryForm } from "@/components/categories/delete-category-form";
import { getAdminCategoryById } from "@/features/categories/queries/admin-categories";
import type { CategoryFormValues } from "@/features/categories/validation";
import { uuidSchema } from "@/lib/validation/common";

export const instant = false;

export default async function EditAdminCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) notFound();

  const category = await getAdminCategoryById(locale, id);
  if (!category) notFound();

  const copy = locale === "my" ? my.Admin.categories : en.Admin.categories;
  const initialValues: CategoryFormValues = {
    nameMy: category.nameMy,
    nameEn: category.nameEn ?? "",
    slug: category.slug,
    isActive: category.isActive,
  };

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">{copy.editTitle}</h1>
        <DeleteCategoryForm
          id={category.id}
          locale={locale}
          label={copy.delete}
          pendingLabel={copy.deleting}
          confirmMessage={copy.confirmDelete}
        />
      </div>
      <AdminCategoryForm
        locale={locale}
        copy={copy}
        initialValues={initialValues}
        categoryId={category.id}
      />
    </section>
  );
}
