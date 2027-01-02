import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AdminActivitiesPage from "@/app/[locale]/admin/(protected)/activities/page";
import en from "@/../messages/en.json";
import { testContext } from "@/test/test-context";

const activityMocks = vi.hoisted(() => ({
  getAdminActivities: vi.fn(),
}));

vi.mock("@/features/activities/queries/admin-activities", () => activityMocks);
vi.mock("@/features/activities/actions", () => ({
  setActivityStatusAction: vi.fn(),
}));

describe("admin activities page", () => {
  beforeEach(() => {
    testContext.locale = "en";
    activityMocks.getAdminActivities.mockResolvedValue({
      activities: [
        {
          id: "6a80ed55-8e17-4cb0-b81e-d8d89872302f",
          title: "Community Service Day",
          slug: "community-service-day",
          categoryName: "School Activities",
          eventDate: new Date("2026-12-12T00:00:00.000Z"),
          updatedAt: new Date("2026-12-30T00:00:00.000Z"),
          status: "PUBLISHED",
        },
      ],
      total: 1,
      pageSize: 20,
    });
  });

  it("renders a complete locale-aware edit button for an activity", async () => {
    render(
      await AdminActivitiesPage({
        searchParams: Promise.resolve({ page: "1" }),
      }),
    );

    expect(
      screen.getByRole("link", {
        name: `${en.Admin.activities.edit}: Community Service Day`,
      }),
    ).toHaveAttribute(
      "href",
      "/en/admin/activities/6a80ed55-8e17-4cb0-b81e-d8d89872302f/edit",
    );
  });
});
