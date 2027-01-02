import { describe, expect, it } from "vitest";
import {
  parseActivityFormData,
  slugFromTitle,
} from "@/features/activities/validation";

const categoryId = "6a80ed55-8e17-4cb0-b81e-d8d89872302f";

function formData(overrides: Record<string, string> = {}) {
  const form = new FormData();
  form.set("titleMy", "ကျောင်းလှုပ်ရှားမှု");
  form.set("titleEn", "School Activity");
  form.set("slug", "");
  form.set("descriptionMy", "မြန်မာဖော်ပြချက်");
  form.set("descriptionEn", "");
  form.set("eventDate", "");
  form.set("categoryId", categoryId);
  form.set("status", "DRAFT");
  for (const [key, value] of Object.entries(overrides)) form.set(key, value);
  return form;
}

describe("activity form validation", () => {
  it("allows drafts without optional event dates and generates a slug from English title", () => {
    const result = parseActivityFormData(formData());

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.status).toBe("DRAFT");
      expect(result.data.eventDate).toBeNull();
      expect(result.data.slug).toBe("school-activity");
    }
  });

  it("allows a draft with incomplete Myanmar title and description", () => {
    const result = parseActivityFormData(
      formData({
        titleMy: "",
        descriptionMy: "",
        status: "DRAFT",
      }),
    );

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.titleMy).toBe("");
      expect(result.data.descriptionMy).toBe("");
    }
  });

  it("requires an event date to publish", () => {
    const result = parseActivityFormData(formData({ status: "PUBLISHED" }));
    expect(result).toMatchObject({
      success: false,
      error: "dateRequiredForPublish",
    });
  });

  it("rejects malformed or duplicate-separator slugs", () => {
    const result = parseActivityFormData(
      formData({ slug: "school--activity" }),
    );
    expect(result).toMatchObject({ success: false, error: "slugInvalid" });
  });

  it("requires an explicit URL slug for Myanmar-only titles", () => {
    const result = parseActivityFormData(
      formData({ titleEn: "", slug: "" }),
    );
    expect(result).toMatchObject({ success: false, error: "slugRequired" });
  });

  it("rejects invalid calendar dates and generates normalized slugs", () => {
    expect(
      parseActivityFormData(
        formData({ eventDate: "2027-02-30" }),
      ),
    ).toMatchObject({ success: false, error: "dateInvalid" });
    expect(slugFromTitle("  Community Service Day! ")).toBe(
      "community-service-day",
    );
  });

  it("rejects published activities without required Myanmar content", () => {
    expect(
      parseActivityFormData(
        formData({
          titleMy: "",
          status: "PUBLISHED",
          eventDate: "2027-01-01",
        }),
      ),
    ).toMatchObject({ success: false, error: "titleRequired" });
    expect(
      parseActivityFormData(
        formData({
          descriptionMy: "",
          status: "PUBLISHED",
          eventDate: "2027-01-01",
        }),
      ),
    ).toMatchObject({ success: false, error: "descriptionRequired" });
  });
});
