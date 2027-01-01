import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AdminDashboardPage from "@/app/[locale]/admin/(protected)/dashboard/page";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { testContext } from "@/test/test-context";

const dashboardData = vi.hoisted(() => ({
  getAdminDashboardData: vi.fn(),
}));

vi.mock("@/features/admin/queries/dashboard-data", () => dashboardData);

const testData = {
  counts: {
    publishedActivities: 12,
    draftActivities: 3,
    categories: 4,
    albums: 5,
    images: 13,
  },
  recentActivities: [
    {
      id: "activity-1",
      title: "School Community Day",
      status: "PUBLISHED" as const,
      createdAt: new Date("2026-12-30T00:00:00.000Z"),
    },
  ],
};

async function renderDashboard() {
  render(await AdminDashboardPage());
}

describe("admin dashboard page", () => {
  beforeEach(() => {
    testContext.locale = "en";
    dashboardData.getAdminDashboardData.mockResolvedValue(testData);
  });

  it("shows operational counts, recent activity, and admin shortcuts", async () => {
    await renderDashboard();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: en.Admin.dashboard.title,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getAllByText("13")).toHaveLength(1);
    expect(screen.getByText("School Community Day")).toBeInTheDocument();
    expect(screen.getByText(en.Admin.dashboard.status.published)).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: new RegExp(en.Admin.dashboard.shortcuts.createActivity),
      }),
    ).toHaveAttribute("href", "/en/admin/activities/new");
    expect(dashboardData.getAdminDashboardData).toHaveBeenCalledWith("en");
  });

  it("renders localized dashboard labels and locale-prefixed shortcuts", async () => {
    testContext.locale = "my";
    await renderDashboard();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: my.Admin.dashboard.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: my.Admin.dashboard.overview,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: new RegExp(my.Admin.dashboard.shortcuts.manageGallery),
      }),
    ).toHaveAttribute("href", "/my/admin/gallery");
    expect(dashboardData.getAdminDashboardData).toHaveBeenCalledWith("my");
  });

  it("keeps English and Myanmar dashboard translation keys aligned", () => {
    const flattenKeys = (value: object, prefix = ""): string[] =>
      Object.entries(value).flatMap(([key, child]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        return child !== null && typeof child === "object"
          ? flattenKeys(child, path)
          : [path];
      });

    expect(flattenKeys(en.Admin.dashboard).sort()).toEqual(
      flattenKeys(my.Admin.dashboard).sort(),
    );
  });
});
