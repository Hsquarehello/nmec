import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/db/prisma";

export type PublicActivityCard = {
  id: string;
  slug: string;
  titleMy: string;
  titleEn: string | null;
  eventDate: Date | null;
  coverImage: { secureUrl: string | null; altTextMy: string | null; altTextEn: string | null } | null;
  category: { nameMy: string; nameEn: string | null; slug: string };
};

export async function getPublicActivityCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag("public-activities", "activity-categories");

  return prisma.activityCategory.findMany({
    where: { isActive: true, activities: { some: { status: "PUBLISHED" } } },
    orderBy: { nameMy: "asc" },
    select: { nameMy: true, nameEn: true, slug: true },
  });
}

export async function getPublishedActivities({
  locale,
  page,
  pageSize = 12,
  categorySlug,
  search,
}: {
  locale: "my" | "en";
  page: number;
  pageSize?: number;
  categorySlug?: string;
  search?: string;
}) {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-activities");

  const searchTerm = search?.trim();
  const titleSearch = locale === "en"
    ? {
        OR: [
          { titleEn: { contains: searchTerm, mode: "insensitive" as const } },
          { titleMy: { contains: searchTerm, mode: "insensitive" as const } },
        ],
      }
    : { titleMy: { contains: searchTerm, mode: "insensitive" as const } };

  const where = {
    status: "PUBLISHED" as const,
    ...(categorySlug ? { category: { slug: categorySlug } } : {}),
    ...(searchTerm ? titleSearch : {}),
  };

  const [items, total] = await Promise.all([
    prisma.activity.findMany({
      where,
      orderBy: [{ eventDate: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        slug: true,
        categoryId: true,
        titleMy: true,
        titleEn: true,
        eventDate: true,
        coverImage: {
          select: { secureUrl: true, altTextMy: true, altTextEn: true },
        },
        category: { select: { nameMy: true, nameEn: true, slug: true } },
      },
    }),
    prisma.activity.count({ where }),
  ]);

  return { items: items as PublicActivityCard[], total, pageSize };
}

export async function getPublicActivityBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-activities", `public-activity:${slug}`);

  return prisma.activity.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: {
      id: true,
      slug: true,
      categoryId: true,
      titleMy: true,
      titleEn: true,
      descriptionMy: true,
      descriptionEn: true,
      eventDate: true,
      participants: true,
      gradeLevel: true,
      category: { select: { nameMy: true, nameEn: true, slug: true } },
      coverImage: {
        select: { secureUrl: true, altTextMy: true, altTextEn: true, width: true, height: true },
      },
      images: {
        orderBy: { sortOrder: "asc" },
        select: { id: true, secureUrl: true, altTextMy: true, altTextEn: true, captionMy: true, captionEn: true, width: true, height: true },
      },
    },
  });
}

export async function getRelatedPublishedActivities(activityId: string, categoryId: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-activities");

  return prisma.activity.findMany({
    where: { status: "PUBLISHED", categoryId, id: { not: activityId } },
    orderBy: [{ eventDate: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
    take: 3,
    select: {
      id: true,
      slug: true,
      titleMy: true,
      titleEn: true,
      eventDate: true,
      coverImage: { select: { secureUrl: true, altTextMy: true, altTextEn: true } },
      category: { select: { nameMy: true, nameEn: true, slug: true } },
    },
  });
}

export async function getFeaturedPublishedActivities(limit = 3) {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-activities");

  return prisma.activity.findMany({
    where: { status: "PUBLISHED", isFeatured: true },
    orderBy: [{ eventDate: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
    take: limit,
    select: {
      id: true,
      slug: true,
      titleMy: true,
      titleEn: true,
      summaryMy: true,
      summaryEn: true,
      descriptionMy: true,
      descriptionEn: true,
      eventDate: true,
      coverImage: {
        select: { secureUrl: true, altTextMy: true, altTextEn: true },
      },
      category: { select: { nameMy: true, nameEn: true, slug: true } },
    },
  });
}

export async function getLatestPublishedActivities(limit = 3) {
  "use cache";
  cacheLife("minutes");
  cacheTag("public-activities");

  return prisma.activity.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ publishedAt: { sort: "desc", nulls: "last" } }, { eventDate: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
    take: limit,
    select: {
      id: true,
      slug: true,
      titleMy: true,
      titleEn: true,
      summaryMy: true,
      summaryEn: true,
      descriptionMy: true,
      descriptionEn: true,
      eventDate: true,
      coverImage: {
        select: { secureUrl: true, altTextMy: true, altTextEn: true },
      },
    },
  });
}
