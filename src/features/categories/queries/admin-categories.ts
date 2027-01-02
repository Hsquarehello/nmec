import "server-only";
import { requireAdministrator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/db/prisma";

export async function getAdminCategories(
  locale: "my" | "en",
  search = "",
) {
  await requireAdministrator(locale);
  const term = search.trim().slice(0, 120);

  const rows = await prisma.activityCategory.findMany({
    where: term
      ? {
          OR: [
            { nameMy: { contains: term, mode: "insensitive" } },
            { nameEn: { contains: term, mode: "insensitive" } },
            { slug: { contains: term, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { nameMy: "asc" },
    select: {
      id: true,
      nameMy: true,
      nameEn: true,
      slug: true,
      isActive: true,
      _count: { select: { activities: true } },
    },
  });

  return rows.map((category) => ({
    ...category,
    name:
      locale === "en"
        ? category.nameEn || category.nameMy
        : category.nameMy,
  }));
}

export async function getAdminCategoryById(
  locale: "my" | "en",
  id: string,
) {
  await requireAdministrator(locale);
  return prisma.activityCategory.findUnique({
    where: { id },
    select: {
      id: true,
      nameMy: true,
      nameEn: true,
      slug: true,
      isActive: true,
    },
  });
}
