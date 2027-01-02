import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { AdminActivityForm } from "@/components/activities/admin-activity-form";
import { getAdminActivityCategories } from "@/features/activities/queries/admin-activities";
import type { ActivityFormValues } from "@/features/activities/validation";

export const instant = false;

export default async function NewAdminActivityPage() {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();

  const categories = await getAdminActivityCategories(locale);
  const copy = locale === "my" ? my.Admin.activities : en.Admin.activities;
  const initialValues: ActivityFormValues = {
    titleMy: "",
    titleEn: "",
    slug: "",
    descriptionMy: "",
    descriptionEn: "",
    summaryMy: "",
    summaryEn: "",
    eventDate: "",
    participants: "",
    gradeLevel: "",
    categoryId: "",
    status: "DRAFT",
    isFeatured: false,
  };

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">{copy.newTitle}</h1>
      {categories.length === 0 ? (
        <p className="mb-5 rounded-sm border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          {copy.errors.categoryUnavailable}
        </p>
      ) : null}
      <AdminActivityForm
        locale={locale}
        categories={categories}
        copy={copy}
        initialValues={initialValues}
      />
    </section>
  );
}
