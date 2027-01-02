import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdministrator: vi.fn(),
  findUnique: vi.fn(),
  findFirst: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
}));

vi.mock("@/lib/auth/authorization", () => ({
  requireAdministrator: mocks.requireAdministrator,
}));

vi.mock("@/lib/db/prisma", () => ({
  prisma: {
    activityCategory: {
      findUnique: mocks.findUnique,
      findFirst: mocks.findFirst,
      create: mocks.create,
      update: mocks.update,
      delete: mocks.delete,
    },
  },
}));

import {
  deleteAdminCategory,
  saveAdminCategory,
} from "@/features/categories/mutations/admin-categories";

describe("admin category mutations", () => {
  beforeEach(() => {
    mocks.requireAdministrator.mockReset();
    mocks.requireAdministrator.mockResolvedValue({
      adminId: "admin-1",
      email: "admin@example.com",
      name: null,
    });
    mocks.findUnique.mockReset();
    mocks.findFirst.mockReset();
    mocks.create.mockReset();
    mocks.update.mockReset();
    mocks.delete.mockReset();
  });

  it("rejects duplicate slugs", async () => {
    mocks.findFirst.mockResolvedValue({ id: "existing-category" });

    await expect(
      saveAdminCategory("en", null, {
        nameMy: "ကျောင်းလှုပ်ရှားမှု",
        nameEn: "School Activities",
        slug: "school-activities",
        isActive: true,
      }),
    ).resolves.toEqual({
      success: false,
      error: "slugTaken",
    });
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("creates an authorized category", async () => {
    mocks.findFirst.mockResolvedValue(null);
    mocks.create.mockResolvedValue({ id: "category-1" });

    await expect(
      saveAdminCategory("en", null, {
        nameMy: "ကျောင်းလှုပ်ရှားမှု",
        nameEn: "School Activities",
        slug: "school-activities",
        isActive: true,
      }),
    ).resolves.toEqual({ success: true, id: "category-1" });
  });

  it("prevents deletion when activities depend on the category", async () => {
    mocks.findUnique.mockResolvedValue({
      id: "category-1",
      _count: { activities: 3 },
    });

    await expect(
      deleteAdminCategory("en", "category-1"),
    ).resolves.toEqual({
      success: false,
      error: "categoryInUse",
      dependentActivities: 3,
    });
    expect(mocks.delete).not.toHaveBeenCalled();
  });

  it("deletes an unused category", async () => {
    mocks.findUnique.mockResolvedValue({
      id: "category-1",
      _count: { activities: 0 },
    });
    mocks.delete.mockResolvedValue({ id: "category-1" });

    await expect(
      deleteAdminCategory("en", "category-1"),
    ).resolves.toEqual({ success: true, id: "category-1" });
  });

  it("checks authorization before category writes", async () => {
    mocks.requireAdministrator.mockRejectedValue(new Error("unauthorized"));
    await expect(
      saveAdminCategory("en", null, {
        nameMy: "Category",
        nameEn: null,
        slug: "category",
        isActive: true,
      }),
    ).rejects.toThrow("unauthorized");
    expect(mocks.create).not.toHaveBeenCalled();
  });
});
