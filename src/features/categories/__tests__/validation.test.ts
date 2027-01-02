import { describe, expect, it } from "vitest";
import { parseCategoryFormData } from "@/features/categories/validation";

function formData(overrides: Record<string, string> = {}) {
  const form = new FormData();
  form.set("nameMy", "ကျောင်းလှုပ်ရှားမှု");
  form.set("nameEn", "School Activities");
  form.set("slug", "");
  form.set("isActive", "on");
  for (const [key, value] of Object.entries(overrides)) form.set(key, value);
  return form;
}

describe("category Zod validation", () => {
  it("creates a valid active category and generates a slug", () => {
    const result = parseCategoryFormData(formData());
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.slug).toBe("school-activities");
      expect(result.data.isActive).toBe(true);
      expect(result.data.nameEn).toBe("School Activities");
    }
  });

  it("requires a Myanmar name", () => {
    expect(
      parseCategoryFormData(formData({ nameMy: "" })),
    ).toMatchObject({ success: false, error: "nameRequired" });
  });

  it("rejects malformed and overlong slugs", () => {
    expect(
      parseCategoryFormData(formData({ slug: "school--activities" })),
    ).toMatchObject({ success: false, error: "slugInvalid" });
    expect(
      parseCategoryFormData(formData({ slug: "a".repeat(121) })),
    ).toMatchObject({ success: false, error: "slugTooLong" });
  });
});
