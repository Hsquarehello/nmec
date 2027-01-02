import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ActivitiesPage from "@/app/[locale]/(public)/activities/page";
import ActivityDetailPage from "@/app/[locale]/(public)/activities/[slug]/page";
import PublicLayout from "@/app/[locale]/(public)/layout";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { testContext } from "@/test/test-context";

vi.mock("@/features/activities/queries/public-activities", () => ({
  getPublicActivityCategories: vi.fn(async () => [
    { slug: "community", nameMy: "အသိုင်းအဝိုင်း", nameEn: "Community" },
  ]),
  getPublishedActivities: vi.fn(async () => ({
    items: [
      {
        id: "activity-1",
        slug: "community-service-day",
        titleMy: "လူမှုဝန်ထမ်းနေ့",
        titleEn: "Community Service Day",
        eventDate: new Date("2026-12-12T00:00:00Z"),
        coverImage: {
          secureUrl: "/images/hero.png",
          altTextMy: "အသိုင်းအဝိုင်း လှုပ်ရှားမှု",
          altTextEn: "Community service activity",
        },
        category: {
          slug: "community",
          nameMy: "အသိုင်းအဝိုင်း",
          nameEn: "Community",
        },
      },
    ],
    total: 1,
    pageSize: 12,
  })),
  getPublicActivityBySlug: vi.fn(async (slug: string) =>
    slug === "community-service-day"
      ? {
          id: "activity-1",
          categoryId: "category-1",
          slug,
          titleMy: "လူမှုဝန်ထမ်းနေ့",
          titleEn: "Community Service Day",
          descriptionMy: "ကျောင်းသားနှင့် ဆရာတို့၏ ပူးပေါင်းလှုပ်ရှားမှု",
          descriptionEn: "Students and teachers work together in a meaningful activity.",
          eventDate: new Date("2026-12-12T00:00:00Z"),
          participants: "Students and teachers",
          gradeLevel: "Middle School",
          category: {
            slug: "community",
            nameMy: "အသိုင်းအဝိုင်း",
            nameEn: "Community",
          },
          coverImage: {
            secureUrl: "/images/hero.png",
            altTextMy: "အသိုင်းအဝိုင်း လှုပ်ရှားမှု",
            altTextEn: "Community service activity",
            width: 1200,
            height: 800,
          },
          images: [],
        }
      : null,
  ),
  getRelatedPublishedActivities: vi.fn(async () => []),
}));

async function renderWithLayout(children: React.ReactNode) {
  render(await PublicLayout({ children }));
}

describe("public Activities pages", () => {
  beforeEach(() => {
    testContext.locale = "en";
  });

  it("renders the listing, category filter, localized content and card link", async () => {
    const page = await ActivitiesPage({
      searchParams: Promise.resolve({ page: "1" }),
    });
    await renderWithLayout(page);

    expect(
      screen.getByRole("heading", { level: 1, name: en.Public.activitiesPage.hero.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Community Service Day" })).toBeInTheDocument();
    expect(screen.getByLabelText(en.Public.activitiesPage.category)).toBeInTheDocument();
    expect(screen.getByLabelText(en.Public.activitiesPage.filters.searchLabel)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /View Activity/ }),
    ).toHaveAttribute("href", "/en/activities/community-service-day");
  });

  it("renders the detail page with English fallback content and metadata", async () => {
    const page = await ActivityDetailPage({
      params: Promise.resolve({ slug: "community-service-day" }),
    });
    await renderWithLayout(page);

    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { level: 1, name: "Community Service Day" })).toBeInTheDocument();
    expect(main.getByText("Students and teachers work together in a meaningful activity.")).toBeInTheDocument();
    expect(main.getByText("Students and teachers")).toBeInTheDocument();
    expect(main.getByText("Middle School")).toBeInTheDocument();
    expect(main.getByText(en.Public.activitiesPage.detail.gradeLevel)).toBeInTheDocument();
    expect(main.getByRole("img", { name: "Community service activity" })).toBeInTheDocument();
  });

  it("renders Myanmar listing copy and category names", async () => {
    testContext.locale = "my";
    const page = await ActivitiesPage({
      searchParams: Promise.resolve({ page: "1" }),
    });
    await renderWithLayout(page);

    expect(
      screen.getByRole("heading", { level: 1, name: my.Public.activitiesPage.hero.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "လူမှုဝန်ထမ်းနေ့" })).toBeInTheDocument();
  });
});
