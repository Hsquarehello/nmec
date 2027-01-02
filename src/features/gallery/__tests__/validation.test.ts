import { describe, expect, it } from "vitest";
import { parseGalleryAlbumFormData } from "@/features/gallery/validation";

function formData(overrides: Record<string, string> = {}) {
  const form = new FormData();
  form.set("titleMy", "ကျောင်းပြခန်း");
  form.set("titleEn", "School Gallery");
  form.set("slug", "");
  form.set("descriptionMy", "");
  form.set("descriptionEn", "");
  form.set("categoryId", "");
  form.set("status", "DRAFT");
  for (const [key, value] of Object.entries(overrides)) form.set(key, value);
  return form;
}

describe("gallery album Zod validation", () => {
  it("allows a valid draft and generates a slug", () => {
    const result = parseGalleryAlbumFormData(formData());
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.slug).toBe("school-gallery");
      expect(result.data.status).toBe("DRAFT");
      expect(result.data.categoryId).toBe("");
    }
  });

  it("requires a Myanmar title for published albums", () => {
    const result = parseGalleryAlbumFormData(
      formData({ titleMy: "", status: "PUBLISHED" }),
    );
    expect(result).toMatchObject({ success: false, error: "titleRequired" });
  });

  it("rejects malformed slugs and overlong descriptions", () => {
    expect(
      parseGalleryAlbumFormData(formData({ slug: "gallery--album" })),
    ).toMatchObject({ success: false, error: "slugInvalid" });
    expect(
      parseGalleryAlbumFormData(
        formData({ descriptionMy: "x".repeat(10_001) }),
      ),
    ).toMatchObject({ success: false, error: "descriptionTooLong" });
  });
});
