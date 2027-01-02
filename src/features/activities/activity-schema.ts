import { z } from "zod";
import { optionalTextSchema, uuidSchema } from "@/lib/validation/common";

export const activityLimits = {
  title: 160,
  slug: 120,
  summary: 280,
  description: 10_000,
  participants: 160,
  gradeLevel: 160,
} as const;

const trimmedText = z.string().trim();
const nullableText = () =>
  optionalTextSchema();

export const activityStatusSchema = z.enum(["DRAFT", "PUBLISHED"], {
  error: "statusInvalid",
});

export const publishedActivityRequirementsSchema = z
  .object({
    titleMy: z.string().trim(),
    descriptionMy: z.string().trim(),
    eventDate: z.date().nullable(),
  })
  .refine(
    (values) =>
      values.titleMy.length > 0 &&
      values.descriptionMy.length > 0 &&
      values.eventDate !== null,
    { message: "publishFieldsRequired" },
  );

export const activityFormSchema = z
  .object({
    titleMy: trimmedText,
    titleEn: nullableText(),
    slug: trimmedText,
    descriptionMy: trimmedText,
    descriptionEn: nullableText(),
    summaryMy: nullableText(),
    summaryEn: nullableText(),
    eventDate: trimmedText,
    participants: nullableText(),
    gradeLevel: nullableText(),
    categoryId: trimmedText,
    status: activityStatusSchema,
    isFeatured: z.boolean(),
  })
  .superRefine((values, ctx) => {
    if (values.titleMy.length > activityLimits.title || (values.titleEn?.length ?? 0) > activityLimits.title) {
      ctx.addIssue({ code: "custom", message: "titleTooLong", path: ["titleMy"] });
    }
    if ((values.summaryMy?.length ?? 0) > activityLimits.summary || (values.summaryEn?.length ?? 0) > activityLimits.summary) {
      ctx.addIssue({ code: "custom", message: "englishFieldTooLong", path: ["summaryMy"] });
    }
    if ((values.participants?.length ?? 0) > activityLimits.participants) {
      ctx.addIssue({ code: "custom", message: "participantsTooLong", path: ["participants"] });
    }
    if ((values.gradeLevel?.length ?? 0) > activityLimits.gradeLevel) {
      ctx.addIssue({ code: "custom", message: "gradeLevelTooLong", path: ["gradeLevel"] });
    }
    if (values.descriptionMy.length > activityLimits.description || (values.descriptionEn?.length ?? 0) > activityLimits.description) {
      ctx.addIssue({ code: "custom", message: "descriptionTooLong", path: ["descriptionMy"] });
    }
    if (!values.slug) {
      ctx.addIssue({ code: "custom", message: "slugRequired", path: ["slug"] });
    } else if (values.slug.length > activityLimits.slug) {
      ctx.addIssue({ code: "custom", message: "slugTooLong", path: ["slug"] });
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.slug)) {
      ctx.addIssue({ code: "custom", message: "slugInvalid", path: ["slug"] });
    }
    if (!uuidSchema.safeParse(values.categoryId).success) {
      ctx.addIssue({ code: "custom", message: "categoryRequired", path: ["categoryId"] });
    }
    if (values.status === "PUBLISHED" && !values.titleMy) {
      ctx.addIssue({ code: "custom", message: "titleRequired", path: ["titleMy"] });
    }
    if (values.status === "PUBLISHED" && !values.descriptionMy) {
      ctx.addIssue({ code: "custom", message: "descriptionRequired", path: ["descriptionMy"] });
    }
    if (values.status === "PUBLISHED" && !values.eventDate) {
      ctx.addIssue({ code: "custom", message: "dateRequiredForPublish", path: ["eventDate"] });
    }
    if (values.eventDate) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(values.eventDate)) {
        ctx.addIssue({ code: "custom", message: "dateInvalid", path: ["eventDate"] });
      } else {
        const date = new Date(`${values.eventDate}T12:00:00.000Z`);
        if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== values.eventDate) {
          ctx.addIssue({ code: "custom", message: "dateInvalid", path: ["eventDate"] });
        }
      }
    }
  })
  .transform((values) => {
    let eventDate: Date | null = null;
    if (values.eventDate) {
      eventDate = new Date(`${values.eventDate}T12:00:00.000Z`);
    }

    return {
      titleMy: values.titleMy,
      titleEn: values.titleEn,
      slug: values.slug,
      descriptionMy: values.descriptionMy,
      descriptionEn: values.descriptionEn,
      summaryMy: values.summaryMy,
      summaryEn: values.summaryEn,
      eventDate,
      participants: values.participants,
      gradeLevel: values.gradeLevel,
      categoryId: values.categoryId,
      status: values.status,
      isFeatured: values.isFeatured,
    };
  });
