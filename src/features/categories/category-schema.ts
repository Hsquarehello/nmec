import { z } from "zod";
import { optionalTextSchema } from "@/lib/validation/common";

export const categoryLimits = {
  name: 160,
  slug: 120,
} as const;

export const categoryFormSchema = z
  .object({
    nameMy: z.string().trim(),
    nameEn: optionalTextSchema(),
    slug: z.string().trim(),
    isActive: z.boolean(),
  })
  .superRefine((values, ctx) => {
    if (!values.nameMy) {
      ctx.addIssue({ code: "custom", message: "nameRequired", path: ["nameMy"] });
    } else if (values.nameMy.length > categoryLimits.name) {
      ctx.addIssue({ code: "custom", message: "nameTooLong", path: ["nameMy"] });
    }
    if ((values.nameEn?.length ?? 0) > categoryLimits.name) {
      ctx.addIssue({ code: "custom", message: "nameTooLong", path: ["nameEn"] });
    }
    if (!values.slug) {
      ctx.addIssue({ code: "custom", message: "slugRequired", path: ["slug"] });
    } else if (values.slug.length > categoryLimits.slug) {
      ctx.addIssue({ code: "custom", message: "slugTooLong", path: ["slug"] });
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.slug)) {
      ctx.addIssue({ code: "custom", message: "slugInvalid", path: ["slug"] });
    }
  });

export type CategoryInput = z.infer<typeof categoryFormSchema>;
export type CategoryValidationError =
  | "nameRequired"
  | "nameTooLong"
  | "slugInvalid"
  | "slugRequired"
  | "slugTooLong";
