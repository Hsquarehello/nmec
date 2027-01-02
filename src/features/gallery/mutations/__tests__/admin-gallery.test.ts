import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireAdministrator: vi.fn(),
  albumFindUnique: vi.fn(),
  albumFindFirst: vi.fn(),
  albumCreate: vi.fn(),
  albumUpdate: vi.fn(),
  albumDelete: vi.fn(),
  transaction: vi.fn(),
  categoryFindFirst: vi.fn(),
}));

vi.mock("@/lib/auth/authorization", () => ({
  requireAdministrator: mocks.requireAdministrator,
}));

vi.mock("@/lib/db/prisma", () => ({
  prisma: {
    $transaction: mocks.transaction,
    activityCategory: { findFirst: mocks.categoryFindFirst },
    galleryAlbum: {
      findUnique: mocks.albumFindUnique,
      findFirst: mocks.albumFindFirst,
      create: mocks.albumCreate,
      update: mocks.albumUpdate,
      delete: mocks.albumDelete,
    },
  },
}));

import {
  deleteAdminGalleryAlbum,
  moveAdminGalleryImage,
  saveAdminGalleryAlbum,
  setAdminGalleryStatus,
} from "@/features/gallery/mutations/admin-gallery";

describe("admin gallery mutations", () => {
  beforeEach(() => {
    mocks.requireAdministrator.mockReset();
    mocks.requireAdministrator.mockResolvedValue({
      adminId: "admin-1",
      email: "admin@example.com",
      name: null,
    });
    for (const mock of [
      mocks.albumFindUnique,
      mocks.albumFindFirst,
      mocks.albumCreate,
      mocks.albumUpdate,
      mocks.albumDelete,
      mocks.transaction,
      mocks.categoryFindFirst,
    ]) mock.mockReset();
  });

  it("creates an authorized draft album", async () => {
    mocks.albumFindUnique.mockResolvedValue(null);
    mocks.albumFindFirst.mockResolvedValue(null);
    mocks.albumCreate.mockResolvedValue({ id: "album-1" });

    await expect(
      saveAdminGalleryAlbum("en", null, {
        titleMy: "ကျောင်းပြခန်း",
        titleEn: "School Gallery",
        slug: "school-gallery",
        descriptionMy: null,
        descriptionEn: null,
        categoryId: "",
        status: "DRAFT",
      }),
    ).resolves.toEqual({ success: true, id: "album-1" });
  });

  it("rejects duplicate album slugs", async () => {
    mocks.albumFindUnique.mockResolvedValue(null);
    mocks.albumFindFirst.mockResolvedValue({ id: "existing-album" });

    await expect(
      saveAdminGalleryAlbum("en", null, {
        titleMy: "School Gallery",
        titleEn: null,
        slug: "school-gallery",
        descriptionMy: null,
        descriptionEn: null,
        categoryId: "",
        status: "DRAFT",
      }),
    ).resolves.toEqual({ success: false, error: "slugTaken" });
  });

  it("requires a title to publish", async () => {
    mocks.albumFindUnique.mockResolvedValue({
      id: "album-1",
      titleMy: "",
      publishedAt: null,
    });

    await expect(
      setAdminGalleryStatus("en", "album-1", "PUBLISHED"),
    ).resolves.toEqual({ success: false, error: "titleRequired" });
  });

  it("deletes an album through a transaction", async () => {
    mocks.transaction.mockImplementation(
      async (callback: (tx: { galleryAlbum: { delete: typeof mocks.albumDelete } }) => unknown) =>
        callback({ galleryAlbum: { delete: mocks.albumDelete } }),
    );
    mocks.albumDelete.mockResolvedValue({ id: "album-1" });

    await expect(
      deleteAdminGalleryAlbum("en", "album-1"),
    ).resolves.toEqual({ success: true });
  });

  it("reorders existing images in a transaction", async () => {
    const galleryImageUpdate = vi.fn();
    mocks.transaction.mockImplementation(
      async (callback: (tx: {
        galleryImage: {
          findMany: () => Promise<{ id: string }[]>;
          update: typeof galleryImageUpdate;
        };
      }) => unknown) =>
        callback({
          galleryImage: {
            findMany: async () => [{ id: "image-1" }, { id: "image-2" }],
            update: galleryImageUpdate,
          },
        }),
    );

    await moveAdminGalleryImage(
      "en",
      "album-1",
      "image-2",
      "up",
    );
    expect(galleryImageUpdate).toHaveBeenCalledTimes(2);
  });

  it("denies mutations before database writes", async () => {
    mocks.requireAdministrator.mockRejectedValue(new Error("unauthorized"));
    await expect(
      saveAdminGalleryAlbum("en", null, {
        titleMy: "Gallery",
        titleEn: null,
        slug: "gallery",
        descriptionMy: null,
        descriptionEn: null,
        categoryId: "",
        status: "DRAFT",
      }),
    ).rejects.toThrow("unauthorized");
    expect(mocks.albumCreate).not.toHaveBeenCalled();
  });
});
