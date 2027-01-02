import {
  activityFormSchema,
  activityLimits,
} from "@/features/activities/activity-schema";

export { activityLimits };

export type ActivityStatus = "DRAFT" | "PUBLISHED";

export type ActivityInput = {
  titleMy: string;
  titleEn: string | null;
  slug: string;
  descriptionMy: string;
  descriptionEn: string | null;
  summaryMy: string | null;
  summaryEn: string | null;
  eventDate: Date | null;
  participants: string | null;
  gradeLevel: string | null;
  categoryId: string;
  status: ActivityStatus;
  isFeatured: boolean;
};

export type ActivityFormValues = Omit<
  ActivityInput,
  "eventDate"
> & { eventDate: string };

export type ActivityValidationError =
  | "titleRequired"
  | "titleTooLong"
  | "descriptionRequired"
  | "descriptionTooLong"
  | "englishFieldTooLong"
  | "slugInvalid"
  | "slugRequired"
  | "slugTooLong"
  | "dateInvalid"
  | "dateRequiredForPublish"
  | "categoryRequired"
  | "statusInvalid"
  | "participantsTooLong"
  | "gradeLevelTooLong";

export type ActivityValidationResult =
  | { success: true; data: ActivityInput; values: ActivityFormValues }
  | { success: false; error: ActivityValidationError; values: ActivityFormValues };

function value(formData: FormData, key: string) {
  const field = formData.get(key);
  return typeof field === "string" ? field.trim() : "";
}

export function slugFromTitle(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, activityLimits.slug)
    .replace(/-+$/g, "");
}

export function parseActivityFormData(formData: FormData): ActivityValidationResult {
  const titleMy = value(formData, "titleMy");
  const titleEn = value(formData, "titleEn") || null;
  const slugValue = value(formData, "slug");
  const slug = slugValue || slugFromTitle(titleEn || titleMy);
  const descriptionMy = value(formData, "descriptionMy");
  const descriptionEn = value(formData, "descriptionEn") || null;
  const summaryMy = value(formData, "summaryMy") || null;
  const summaryEn = value(formData, "summaryEn") || null;
  const eventDateValue = value(formData, "eventDate");
  const categoryId = value(formData, "categoryId");
  const statusValue = value(formData, "status");
  const participants = value(formData, "participants") || null;
  const gradeLevel = value(formData, "gradeLevel") || null;
  const isFeatured = formData.get("isFeatured") === "on";

  const values: ActivityFormValues = {
    titleMy,
    titleEn,
    slug,
    descriptionMy,
    descriptionEn,
    summaryMy,
    summaryEn,
    eventDate: eventDateValue,
    participants,
    gradeLevel,
    categoryId,
    status: statusValue === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
    isFeatured,
  };

  const parsed = activityFormSchema.safeParse({
    titleMy,
    titleEn: titleEn ?? "",
    slug,
    descriptionMy,
    descriptionEn: descriptionEn ?? "",
    summaryMy: summaryMy ?? "",
    summaryEn: summaryEn ?? "",
    eventDate: eventDateValue,
    participants: participants ?? "",
    gradeLevel: gradeLevel ?? "",
    categoryId,
    status: statusValue,
    isFeatured,
  });

  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const error = (issue?.message ?? "notFound") as ActivityValidationError;
    return { success: false, error, values };
  }

  return { success: true, data: parsed.data, values };
}
