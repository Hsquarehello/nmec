import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdministrator: vi.fn(),
  categoryFindMany: vi.fn(),
  categoryFindFirst: vi.fn(),
  activityFindMany: vi.fn(),
  activityCount: vi.fn(),
  activityFindUnique: vi.fn(),
  activityFindFirst: vi.fn(),
  activityCreate: vi.fn(),
  activityUpdate: vi.fn(),
  activityUpdateMany: vi.fn(),
  activityDelete: vi.fn(),
}));

vi.mock("@/lib/auth/authorization", () => ({
  requireAdministrator: mocks.requireAdministrator,
}));

vi.mock("@/lib/db/prisma", () => ({
  prisma: {
    activityCategory: {
      findMany: mocks.categoryFindMany,
      findFirst: mocks.categoryFindFirst,
    },
    activity: {
      findMany: mocks.activityFindMany,
      count: mocks.activityCount,
      findUnique: mocks.activityFindUnique,
      findFirst: mocks.activityFindFirst,
      create: mocks.activityCreate,
      update: mocks.activityUpdate,
      updateMany: mocks.activityUpdateMany,
      delete: mocks.activityDelete,
    },
  },
}));

import {
  getAdminActivities,
  getAdminActivityById,
  getAdminActivityCategories,
} from "@/features/activities/queries/admin-activities";
import {
  deleteAdminActivity,
  saveAdminActivity,
  setAdminActivityStatus,
} from "@/features/activities/mutations/admin-activities";

describe("admin activity data access", () => {
  beforeEach(() => {
    mocks.requireAdministrator.mockReset();
    mocks.requireAdministrator.mockRejectedValue(new Error("unauthorized"));
    for (const mock of [
      mocks.categoryFindMany,
      mocks.categoryFindFirst,
      mocks.activityFindMany,
      mocks.activityCount,
      mocks.activityFindUnique,
      mocks.activityFindFirst,
      mocks.activityCreate,
      mocks.activityUpdate,
      mocks.activityUpdateMany,
      mocks.activityDelete,
    ]) {
      mock.mockReset();
    }
  });

  it("denies anonymous admin reads before querying private content", async () => {
    await expect(getAdminActivities("en", { page: 1 })).rejects.toThrow("unauthorized");
    await expect(getAdminActivityById("en", "id")).rejects.toThrow("unauthorized");
    await expect(getAdminActivityCategories("en")).rejects.toThrow("unauthorized");
    expect(mocks.activityFindMany).not.toHaveBeenCalled();
    expect(mocks.categoryFindMany).not.toHaveBeenCalled();
  });

  it("denies mutations before any database write", async () => {
    const input = {
      titleMy: "လှုပ်ရှားမှု",
      titleEn: null,
      slug: "activity",
      descriptionMy: "ဖော်ပြချက်",
      descriptionEn: null,
      summaryMy: null,
      summaryEn: null,
      eventDate: null,
      participants: null,
      gradeLevel: null,
      categoryId: "6a80ed55-8e17-4cb0-b81e-d8d89872302f",
      status: "DRAFT" as const,
      isFeatured: false,
    };

    await expect(saveAdminActivity("en", null, input)).rejects.toThrow("unauthorized");
    await expect(deleteAdminActivity("en", "id")).rejects.toThrow("unauthorized");
    await expect(
      setAdminActivityStatus("en", "id", "PUBLISHED"),
    ).rejects.toThrow("unauthorized");
    expect(mocks.activityCreate).not.toHaveBeenCalled();
    expect(mocks.activityUpdate).not.toHaveBeenCalled();
    expect(mocks.activityDelete).not.toHaveBeenCalled();
    expect(mocks.activityUpdateMany).not.toHaveBeenCalled();
  });

  it("creates an authorized draft and rejects an already-used slug", async () => {
    mocks.requireAdministrator.mockResolvedValue({
      adminId: "admin-1",
      email: "admin@example.com",
      name: null,
    });
    mocks.categoryFindFirst.mockResolvedValue({ id: "6a80ed55-8e17-4cb0-b81e-d8d89872302f" });
    mocks.activityFindUnique.mockResolvedValue(null);
    mocks.activityFindFirst.mockResolvedValue(null);
    mocks.activityCreate.mockResolvedValue({ id: "activity-1" });

    const input = {
      titleMy: "လှုပ်ရှားမှု",
      titleEn: null,
      slug: "activity",
      descriptionMy: "ဖော်ပြချက်",
      descriptionEn: null,
      summaryMy: null,
      summaryEn: null,
      eventDate: null,
      participants: null,
      gradeLevel: null,
      categoryId: "6a80ed55-8e17-4cb0-b81e-d8d89872302f",
      status: "DRAFT" as const,
      isFeatured: false,
    };

    await expect(saveAdminActivity("my", null, input)).resolves.toEqual({
      success: true,
      id: "activity-1",
    });
    expect(mocks.activityCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          status: "DRAFT",
          publishedAt: null,
          createdById: "admin-1",
        }),
        select: { id: true },
      }),
    );

    mocks.activityFindFirst.mockResolvedValue({ id: "existing" });
    await expect(saveAdminActivity("my", null, input)).resolves.toEqual({
      success: false,
      error: "slugTaken",
    });
    expect(mocks.activityCreate).toHaveBeenCalledTimes(1);
  });

  it("does not publish an activity without a date", async () => {
    mocks.requireAdministrator.mockResolvedValue({
      adminId: "admin-1",
      email: "admin@example.com",
      name: null,
    });
    mocks.activityFindUnique.mockResolvedValue({
      id: "activity-1",
      titleMy: "လှုပ်ရှားမှု",
      descriptionMy: "ဖော်ပြချက်",
      eventDate: null,
      publishedAt: null,
    });

    await expect(
      setAdminActivityStatus("my", "activity-1", "PUBLISHED"),
    ).resolves.toEqual({
      success: false,
      error: "publishFieldsRequired",
    });
    expect(mocks.activityUpdateMany).not.toHaveBeenCalled();
  });
});
