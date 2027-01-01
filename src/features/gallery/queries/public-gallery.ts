import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/db/prisma";

export async function getPublishedGalleryAlbums({
  page,
  pageSize = 12,
}: {
  page: number;
  pageSize?: number;
}) {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-gallery");

  const where = { status: "PUBLISHED" as const };
  const [albums, total] = await Promise.all([
    prisma.galleryAlbum.findMany({
      where,
      orderBy: [
        { publishedAt: { sort: "desc", nulls: "last" } },
        { createdAt: "desc" },
      ],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        slug: true,
        titleMy: true,
        titleEn: true,
        coverImage: {
          select: {
            secureUrl: true,
            altTextMy: true,
            altTextEn: true,
          },
        },
        category: {
          select: {
            nameMy: true,
            nameEn: true,
          },
        },
        _count: { select: { images: true } },
      },
    }),
    prisma.galleryAlbum.count({ where }),
  ]);

  return { albums, total, pageSize };
}

export async function getPublishedGalleryAlbumBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-gallery", `public-gallery:${slug}`);

  return prisma.galleryAlbum.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: {
      id: true,
      slug: true,
      titleMy: true,
      titleEn: true,
      descriptionMy: true,
      descriptionEn: true,
      coverImage: {
        select: {
          id: true,
          secureUrl: true,
          altTextMy: true,
          altTextEn: true,
        },
      },
      category: {
        select: {
          nameMy: true,
          nameEn: true,
        },
      },
      images: {
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        select: {
          id: true,
          secureUrl: true,
          altTextMy: true,
          altTextEn: true,
          captionMy: true,
          captionEn: true,
          width: true,
          height: true,
        },
      },
    },
  });
}

export async function getPublishedGalleryPreview(limit = 3) {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-gallery");

  return prisma.galleryAlbum.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [
      { publishedAt: { sort: "desc", nulls: "last" } },
      { createdAt: "desc" },
    ],
    take: limit,
    select: {
      id: true,
      slug: true,
      titleMy: true,
      titleEn: true,
      coverImage: {
        select: {
          secureUrl: true,
          altTextMy: true,
          altTextEn: true,
        },
      },
      images: {
        where: { secureUrl: { not: null } },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        take: 1,
        select: {
          secureUrl: true,
          altTextMy: true,
          altTextEn: true,
        },
      },
    },
  });
}
