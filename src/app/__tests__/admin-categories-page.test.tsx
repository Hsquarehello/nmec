import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AdminCategoriesPage from "@/app/[locale]/admin/(protected)/categories/page";
import en from "@/../messages/en.json";
import { testContext } from "@/test/test-context";

const categoryMocks = vi.hoisted(() => ({
  getAdminCategories: vi.fn(),
}));

vi.mock("@/features/categories/queries/admin-categories", () => categoryMocks);

describe("admin categories page", () => {
  beforeEach(() => {
    testContext.locale = "en";
    categoryMocks.getAdminCategories.mockResolvedValue([
      {
        id: "6a80ed55-8e17-4cb0-b81e-d8d89872302f",
        nameMy: "ကျောင်းလှုပ်ရှားမှု",
        nameEn: "School Activities",
        slug: "school-activities",
        isActive: true,
        name: "School Activities",
        _count: { activities: 3 },
      },
    ]);
  });

  it("renders category details and locale-aware edit link", async () => {
    render(
      await AdminCategoriesPage({
        searchParams: Promise.resolve({ search: "" }),
      }),
    );

    expect(
      screen.getByRole("heading", { level: 1, name: en.Admin.categories.title }),
    ).toBeInTheDocument();
    expect(screen.getByText("School Activities")).toBeInTheDocument();
    expect(screen.getByText("3 activities")).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: `${en.Admin.categories.edit}: School Activities`,
      }),
    ).toHaveAttribute(
      "href",
      "/en/admin/categories/6a80ed55-8e17-4cb0-b81e-d8d89872302f/edit",
    );
  });
});
