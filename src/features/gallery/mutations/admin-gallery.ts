import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { ContentStatus } from "@/generated/prisma/enums";
import { requireAdministrator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/db/prisma";
import type { GalleryAlbumInput } from "@/features/gallery/gallery-schema";

export type GalleryMutationResult =
  | { success: true; id: string }
  | {
      success: false;
      error:
        | "slugTaken"
        | "notFound"
        | "titleRequired"
        | "categoryUnavailable"
        | "imageLimit";
    };

export async function saveAdminGalleryAlbum(
  locale: "my" | "en",
  id: string | null,
  input: GalleryAlbumInput,
): Promise<GalleryMutationResult> {
  const administrator = await requireAdministrator(locale);

  if (input.categoryId) {
    const category = await prisma.activityCategory.findFirst({
      where: { id: input.categoryId, isActive: true },
      select: { id: true },
    });
    if (!category) {
      return { success: false, error: "categoryUnavailable" };
    }
  }

  if (input.status === "PUBLISHED" && !input.titleMy.trim()) {
    return { success: false, error: "titleRequired" };
  }

  const existing = id
    ? await prisma.galleryAlbum.findUnique({
        where: { id },
        select: { id: true, publishedAt: true, _count: { select: { images: true } } },
      })
    : null;
  if (id && !existing) return { success: false, error: "notFound" };
  if (existing && existing._count.images > 40) {
    return { success: false, error: "imageLimit" };
  }

  const duplicate = await prisma.galleryAlbum.findFirst({
    where: {
      slug: input.slug,
      ...(id ? { id: { not: id } } : {}),
    },
    select: { id: true },
  });
  if (duplicate) return { success: false, error: "slugTaken" };

  const data = {
    titleMy: input.titleMy,
    titleEn: input.titleEn,
    slug: input.slug,
    descriptionMy: input.descriptionMy,
    descriptionEn: input.descriptionEn,
    categoryId: input.categoryId || null,
    status:
      input.status === "PUBLISHED"
        ? ContentStatus.PUBLISHED
        : ContentStatus.DRAFT,
    publishedAt:
      input.status === "PUBLISHED"
        ? existing?.publishedAt ?? new Date()
        : existing?.publishedAt ?? null,
  };

  try {
    const album = existing
      ? await prisma.galleryAlbum.update({
          where: { id: existing.id },
          data,
          select: { id: true },
        })
      : await prisma.galleryAlbum.create({
          data: { ...data, createdById: administrator.adminId },
          select: { id: true },
        });
    return { success: true, id: album.id };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") return { success: false, error: "slugTaken" };
      if (error.code === "P2003") return { success: false, error: "categoryUnavailable" };
      if (error.code === "P2025") return { success: false, error: "notFound" };
    }
    throw error;
  }
}

export async function setAdminGalleryStatus(
  locale: "my" | "en",
  id: string,
  status: "DRAFT" | "PUBLISHED",
) {
  await requireAdministrator(locale);
  const album = await prisma.galleryAlbum.findUnique({
    where: { id },
    select: { id: true, titleMy: true, publishedAt: true },
  });
  if (!album) return { success: false as const, error: "notFound" as const };
  if (status === "PUBLISHED" && !album.titleMy.trim()) {
    return { success: false as const, error: "titleRequired" as const };
  }

  await prisma.galleryAlbum.update({
    where: { id },
    data: {
      status,
      publishedAt:
        status === "PUBLISHED"
          ? album.publishedAt ?? new Date()
          : album.publishedAt,
    },
  });
  return { success: true as const };
}

export async function deleteAdminGalleryAlbum(
  locale: "my" | "en",
  id: string,
) {
  await requireAdministrator(locale);
  try {
    await prisma.$transaction(async (tx) => {
      await tx.galleryAlbum.delete({ where: { id } });
    });
    return { success: true as const };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return { success: false as const, error: "notFound" as const };
    }
    throw error;
  }
}

export async function updateAdminGalleryImage(
  locale: "my" | "en",
  albumId: string,
  imageId: string,
  input: {
    altTextMy: string | null;
    altTextEn: string | null;
    captionMy: string | null;
    captionEn: string | null;
  },
) {
  await requireAdministrator(locale);
  const image = await prisma.galleryImage.findFirst({
    where: { id: imageId, albumId },
    select: { id: true },
  });
  if (!image) return { success: false as const, error: "notFound" as const };

  await prisma.galleryImage.update({
    where: { id: imageId },
    data: input,
  });
  return { success: true as const };
}

export async function setAdminGalleryCover(
  locale: "my" | "en",
  albumId: string,
  imageId: string,
) {
  await requireAdministrator(locale);
  const image = await prisma.galleryImage.findFirst({
    where: { id: imageId, albumId },
    select: { id: true },
  });
  if (!image) return { success: false as const, error: "notFound" as const };

  await prisma.galleryAlbum.update({
    where: { id: albumId },
    data: { coverImageId: imageId },
  });
  return { success: true as const };
}

export async function removeAdminGalleryImage(
  locale: "my" | "en",
  albumId: string,
  imageId: string,
) {
  await requireAdministrator(locale);
  const album = await prisma.galleryAlbum.findUnique({
    where: { id: albumId },
    select: { id: true, coverImageId: true },
  });
  if (!album) return { success: false as const, error: "notFound" as const };

  await prisma.$transaction(async (tx) => {
    if (album.coverImageId === imageId) {
      await tx.galleryAlbum.update({
        where: { id: albumId },
        data: { coverImageId: null },
      });
    }
    await tx.galleryImage.deleteMany({
      where: { id: imageId, albumId },
    });

    const remaining = await tx.galleryImage.findMany({
      where: { albumId },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: { id: true },
    });
    for (const [index, image] of remaining.entries()) {
      await tx.galleryImage.update({
        where: { id: image.id },
        data: { sortOrder: index },
      });
    }
  });
  return { success: true as const };
}

export async function moveAdminGalleryImage(
  locale: "my" | "en",
  albumId: string,
  imageId: string,
  direction: "up" | "down",
) {
  await requireAdministrator(locale);

  await prisma.$transaction(async (tx) => {
    const images = await tx.galleryImage.findMany({
      where: { albumId },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: { id: true },
    });
    const currentIndex = images.findIndex((image) => image.id === imageId);
    if (currentIndex < 0) return;
    const targetIndex =
      direction === "up"
        ? Math.max(0, currentIndex - 1)
        : Math.min(images.length - 1, currentIndex + 1);
    if (targetIndex === currentIndex) return;

    const reordered = [...images];
    [reordered[currentIndex], reordered[targetIndex]] =
      [reordered[targetIndex], reordered[currentIndex]];

    for (const [index, image] of reordered.entries()) {
      await tx.galleryImage.update({
        where: { id: image.id },
        data: { sortOrder: index },
      });
    }
  });
  return { success: true as const };
}
