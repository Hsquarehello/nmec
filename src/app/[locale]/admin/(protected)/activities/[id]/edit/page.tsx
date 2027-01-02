import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { AdminActivityForm } from "@/components/activities/admin-activity-form";
import { DeleteActivityForm } from "@/components/activities/delete-activity-form";
import {
  getAdminActivityById,
  getAdminActivityCategories,
} from "@/features/activities/queries/admin-activities";
import type { ActivityFormValues } from "@/features/activities/validation";
import { uuidSchema } from "@/lib/validation/common";

export const instant = false;

export default async function EditAdminActivityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) {
    notFound();
  }

  const [activity, categories] = await Promise.all([
    getAdminActivityById(locale, id),
    getAdminActivityCategories(locale),
  ]);
  if (!activity) notFound();

  const copy = locale === "my" ? my.Admin.activities : en.Admin.activities;
  const initialValues: ActivityFormValues = {
    titleMy: activity.titleMy,
    titleEn: activity.titleEn,
    slug: activity.slug,
    descriptionMy: activity.descriptionMy,
    descriptionEn: activity.descriptionEn,
    summaryMy: activity.summaryMy,
    summaryEn: activity.summaryEn,
    eventDate: activity.eventDate?.toISOString().slice(0, 10) ?? "",
    participants: activity.participants,
    gradeLevel: activity.gradeLevel,
    categoryId: activity.categoryId,
    status: activity.status,
    isFeatured: activity.isFeatured,
  };

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">{copy.editTitle}</h1>
        <DeleteActivityForm
          id={activity.id}
          locale={locale}
          label={copy.delete}
          pendingLabel={copy.deleting}
          confirmMessage={copy.confirmDelete}
        />
      </div>
      <AdminActivityForm
        locale={locale}
        categories={categories}
        copy={copy}
        initialValues={initialValues}
        activityId={activity.id}
      />
    </section>
  );
}
