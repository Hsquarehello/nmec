import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdministrator: vi.fn(),
  activityCount: vi.fn(),
  categoryCount: vi.fn(),
  albumCount: vi.fn(),
  activityImageCount: vi.fn(),
  galleryImageCount: vi.fn(),
  recentActivities: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("@/lib/auth/authorization", () => ({
  requireAdministrator: mocks.requireAdministrator,
}));
vi.mock("@/lib/db/prisma", () => ({
  prisma: {
    activity: {
      count: mocks.activityCount,
      findMany: mocks.recentActivities,
    },
    activityCategory: { count: mocks.categoryCount },
    galleryAlbum: { count: mocks.albumCount },
    activityImage: { count: mocks.activityImageCount },
    galleryImage: { count: mocks.galleryImageCount },
  },
}));

import { getAdminDashboardData } from "@/features/admin/queries/dashboard-data";

describe("admin dashboard data", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireAdministrator.mockResolvedValue({
      adminId: "admin-id",
      email: "admin@example.com",
      name: "Administrator",
    });
    mocks.activityCount
      .mockResolvedValueOnce(8)
      .mockResolvedValueOnce(3);
    mocks.categoryCount.mockResolvedValue(4);
    mocks.albumCount.mockResolvedValue(5);
    mocks.activityImageCount.mockResolvedValue(6);
    mocks.galleryImageCount.mockResolvedValue(7);
    mocks.recentActivities.mockResolvedValue([
      {
        id: "activity-1",
        titleMy: "မြန်မာခေါင်းစဉ်",
        titleEn: null,
        status: "DRAFT",
        createdAt: new Date("2026-12-30T00:00:00.000Z"),
      },
    ]);
  });

  it("returns current counts, combined image totals, and localized recent activity", async () => {
    const data = await getAdminDashboardData("en");

    expect(data.counts).toEqual({
      publishedActivities: 8,
      draftActivities: 3,
      categories: 4,
      albums: 5,
      images: 13,
    });
    expect(data.recentActivities).toEqual([
      {
        id: "activity-1",
        title: "မြန်မာခေါင်းစဉ်",
        status: "DRAFT",
        createdAt: new Date("2026-12-30T00:00:00.000Z"),
      },
    ]);
    expect(mocks.requireAdministrator).toHaveBeenCalledWith("en");
    expect(mocks.activityCount).toHaveBeenNthCalledWith(1, {
      where: { status: "PUBLISHED" },
    });
    expect(mocks.activityCount).toHaveBeenNthCalledWith(2, {
      where: { status: "DRAFT" },
    });
    expect(mocks.recentActivities).toHaveBeenCalledWith({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        titleMy: true,
        titleEn: true,
        status: true,
        createdAt: true,
      },
    });
  });

  it("does not read dashboard data when administrator authorization fails", async () => {
    mocks.requireAdministrator.mockRejectedValueOnce(new Error("Not authorized"));

    await expect(getAdminDashboardData("my")).rejects.toThrow("Not authorized");
    expect(mocks.activityCount).not.toHaveBeenCalled();
    expect(mocks.categoryCount).not.toHaveBeenCalled();
    expect(mocks.albumCount).not.toHaveBeenCalled();
    expect(mocks.activityImageCount).not.toHaveBeenCalled();
    expect(mocks.galleryImageCount).not.toHaveBeenCalled();
    expect(mocks.recentActivities).not.toHaveBeenCalled();
  });
});
