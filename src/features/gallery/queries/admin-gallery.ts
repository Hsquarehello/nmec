import "server-only";
import { requireAdministrator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/db/prisma";

export async function getAdminGalleryAlbums(
  locale: "my" | "en",
  options: { page: number; status?: "DRAFT" | "PUBLISHED"; search?: string },
) {
  await requireAdministrator(locale);
  const pageSize = 20;
  const search = options.search?.trim().slice(0, 120);
  const where = {
    ...(options.status ? { status: options.status } : {}),
    ...(search
      ? {
          OR: [
            { titleMy: { contains: search, mode: "insensitive" as const } },
            { titleEn: { contains: search, mode: "insensitive" as const } },
            { slug: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [rows, total] = await Promise.all([
    prisma.galleryAlbum.findMany({
      where,
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }],
      skip: (options.page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        titleMy: true,
        titleEn: true,
        slug: true,
        status: true,
        updatedAt: true,
        category: { select: { nameMy: true, nameEn: true } },
        _count: { select: { images: true } },
        coverImage: {
          select: {
            secureUrl: true,
            altTextMy: true,
            altTextEn: true,
          },
        },
      },
    }),
    prisma.galleryAlbum.count({ where }),
  ]);

  return {
    albums: rows.map((album) => ({
      ...album,
      title: locale === "en" ? album.titleEn || album.titleMy : album.titleMy,
      categoryName: album.category
        ? locale === "en"
          ? album.category.nameEn || album.category.nameMy
          : album.category.nameMy
        : null,
    })),
    total,
    pageSize,
  };
}

export async function getAdminGalleryAlbumById(
  locale: "my" | "en",
  id: string,
) {
  await requireAdministrator(locale);
  return prisma.galleryAlbum.findUnique({
    where: { id },
    select: {
      id: true,
      titleMy: true,
      titleEn: true,
      slug: true,
      descriptionMy: true,
      descriptionEn: true,
      status: true,
      categoryId: true,
      coverImageId: true,
      images: {
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        select: {
          id: true,
          publicId: true,
          secureUrl: true,
          altTextMy: true,
          altTextEn: true,
          captionMy: true,
          captionEn: true,
          width: true,
          height: true,
          sortOrder: true,
        },
      },
    },
  });
}

export async function getAdminGalleryCategories(locale: "my" | "en") {
  await requireAdministrator(locale);
  return prisma.activityCategory.findMany({
    where: { isActive: true },
    orderBy: { nameMy: "asc" },
    select: { id: true, nameMy: true, nameEn: true },
  });
}
