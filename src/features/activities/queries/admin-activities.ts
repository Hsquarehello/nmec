import "server-only";
import { ContentStatus } from "@/generated/prisma/client";
import { requireAdministrator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/db/prisma";

export type AdminActivityLocale = "my" | "en";

export async function getAdminActivityCategories(locale: AdminActivityLocale) {
  await requireAdministrator(locale);
  return prisma.activityCategory.findMany({
    where: { isActive: true },
    orderBy: { nameMy: "asc" },
    select: { id: true, nameMy: true, nameEn: true },
  });
}

export async function getAdminActivities(
  locale: AdminActivityLocale,
  options: { page: number; status?: "DRAFT" | "PUBLISHED"; search?: string },
) {
  await requireAdministrator(locale);

  const pageSize = 20;
  const search = options.search?.trim().slice(0, 120);
  const where = {
    ...(options.status ? { status: options.status as ContentStatus } : {}),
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
    prisma.activity.findMany({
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
        eventDate: true,
        updatedAt: true,
        category: { select: { nameMy: true, nameEn: true } },
      },
    }),
    prisma.activity.count({ where }),
  ]);

  return {
    activities: rows.map((row) => ({
      ...row,
      title: locale === "en" ? row.titleEn || row.titleMy : row.titleMy,
      categoryName: locale === "en" ? row.category.nameEn || row.category.nameMy : row.category.nameMy,
    })),
    total,
    pageSize,
  };
}

export async function getAdminActivityById(locale: AdminActivityLocale, id: string) {
  await requireAdministrator(locale);
  return prisma.activity.findUnique({
    where: { id },
    select: {
      id: true,
      titleMy: true,
      titleEn: true,
      slug: true,
      descriptionMy: true,
      descriptionEn: true,
      summaryMy: true,
      summaryEn: true,
      eventDate: true,
      participants: true,
      gradeLevel: true,
      categoryId: true,
      status: true,
      isFeatured: true,
    },
  });
}
