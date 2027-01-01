import "server-only";
import { ContentStatus } from "@/generated/prisma/client";
import { requireAdministrator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/db/prisma";

type DashboardLocale = "my" | "en";

export async function getAdminDashboardData(locale: DashboardLocale) {
  await requireAdministrator(locale);

  const [
    publishedActivities,
    draftActivities,
    categories,
    albums,
    activityImages,
    galleryImages,
    recentRows,
  ] = await Promise.all([
    prisma.activity.count({ where: { status: ContentStatus.PUBLISHED } }),
    prisma.activity.count({ where: { status: ContentStatus.DRAFT } }),
    prisma.activityCategory.count(),
    prisma.galleryAlbum.count(),
    prisma.activityImage.count(),
    prisma.galleryImage.count(),
    prisma.activity.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        titleMy: true,
        titleEn: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    counts: {
      publishedActivities,
      draftActivities,
      categories,
      albums,
      images: activityImages + galleryImages,
    },
    recentActivities: recentRows.map((activity) => ({
      id: activity.id,
      title:
        locale === "en"
          ? activity.titleEn || activity.titleMy
          : activity.titleMy,
      status: activity.status,
      createdAt: activity.createdAt,
    })),
  };
}
