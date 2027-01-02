import { z } from "zod";
import { optionalTextSchema, uuidSchema } from "@/lib/validation/common";

export const galleryLimits = {
  title: 160,
  slug: 120,
  description: 10_000,
  altText: 280,
  caption: 500,
  images: 40,
} as const;

export const galleryStatusSchema = z.enum(["DRAFT", "PUBLISHED"], {
  error: "statusInvalid",
});

export const galleryAlbumFormSchema = z
  .object({
    titleMy: z.string().trim(),
    titleEn: optionalTextSchema(),
    slug: z.string().trim(),
    descriptionMy: optionalTextSchema(),
    descriptionEn: optionalTextSchema(),
    categoryId: z.string().trim(),
    status: galleryStatusSchema,
  })
  .superRefine((values, ctx) => {
    if (!values.titleMy) {
      ctx.addIssue({ code: "custom", message: "titleRequired", path: ["titleMy"] });
    } else if (values.titleMy.length > galleryLimits.title) {
      ctx.addIssue({ code: "custom", message: "titleTooLong", path: ["titleMy"] });
    }
    if ((values.titleEn?.length ?? 0) > galleryLimits.title) {
      ctx.addIssue({ code: "custom", message: "titleTooLong", path: ["titleEn"] });
    }
    if ((values.descriptionMy?.length ?? 0) > galleryLimits.description ||
      (values.descriptionEn?.length ?? 0) > galleryLimits.description) {
      ctx.addIssue({ code: "custom", message: "descriptionTooLong", path: ["descriptionMy"] });
    }
    if (!values.slug) {
      ctx.addIssue({ code: "custom", message: "slugRequired", path: ["slug"] });
    } else if (values.slug.length > galleryLimits.slug) {
      ctx.addIssue({ code: "custom", message: "slugTooLong", path: ["slug"] });
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.slug)) {
      ctx.addIssue({ code: "custom", message: "slugInvalid", path: ["slug"] });
    }
    if (values.categoryId && !uuidSchema.safeParse(values.categoryId).success) {
      ctx.addIssue({ code: "custom", message: "categoryInvalid", path: ["categoryId"] });
    }
  });

export type GalleryAlbumInput = z.infer<typeof galleryAlbumFormSchema>;
export type GalleryValidationError =
  | "titleRequired"
  | "titleTooLong"
  | "descriptionTooLong"
  | "slugInvalid"
  | "slugRequired"
  | "slugTooLong"
  | "categoryInvalid"
  | "statusInvalid";

export const galleryImageUpdateSchema = z.object({
  altTextMy: z.string().trim().max(galleryLimits.altText).nullable(),
  altTextEn: z.string().trim().max(galleryLimits.altText).nullable(),
  captionMy: z.string().trim().max(galleryLimits.caption).nullable(),
  captionEn: z.string().trim().max(galleryLimits.caption).nullable(),
});
