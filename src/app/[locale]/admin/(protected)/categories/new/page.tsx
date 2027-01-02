import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { AdminCategoryForm } from "@/components/categories/admin-category-form";
import type { CategoryFormValues } from "@/features/categories/validation";

export const instant = false;

export default async function NewAdminCategoryPage() {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();

  const copy = locale === "my" ? my.Admin.categories : en.Admin.categories;
  const initialValues: CategoryFormValues = {
    nameMy: "",
    nameEn: "",
    slug: "",
    isActive: true,
  };

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">{copy.newTitle}</h1>
      <AdminCategoryForm
        locale={locale}
        copy={copy}
        initialValues={initialValues}
      />
    </section>
  );
}
