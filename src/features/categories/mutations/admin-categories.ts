import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { requireAdministrator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/db/prisma";
import type { CategoryInput } from "@/features/categories/category-schema";

export type CategoryMutationResult =
  | { success: true; id: string }
  | {
      success: false;
      error:
        | "slugTaken"
        | "notFound"
        | "categoryInUse";
      dependentActivities?: number;
    };

export async function saveAdminCategory(
  locale: "my" | "en",
  id: string | null,
  input: CategoryInput,
): Promise<CategoryMutationResult> {
  await requireAdministrator(locale);

  if (id) {
    const existing = await prisma.activityCategory.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) return { success: false, error: "notFound" };
  }

  const duplicate = await prisma.activityCategory.findFirst({
    where: {
      slug: input.slug,
      ...(id ? { id: { not: id } } : {}),
    },
    select: { id: true },
  });
  if (duplicate) return { success: false, error: "slugTaken" };

  try {
    const category = id
      ? await prisma.activityCategory.update({
          where: { id },
          data: {
            nameMy: input.nameMy,
            nameEn: input.nameEn,
            slug: input.slug,
            isActive: input.isActive,
          },
          select: { id: true },
        })
      : await prisma.activityCategory.create({
          data: {
            nameMy: input.nameMy,
            nameEn: input.nameEn,
            slug: input.slug,
            isActive: input.isActive,
          },
          select: { id: true },
        });

    return { success: true, id: category.id };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") return { success: false, error: "slugTaken" };
      if (error.code === "P2025") return { success: false, error: "notFound" };
    }
    throw error;
  }
}

export async function deleteAdminCategory(
  locale: "my" | "en",
  id: string,
): Promise<CategoryMutationResult> {
  await requireAdministrator(locale);

  const category = await prisma.activityCategory.findUnique({
    where: { id },
    select: {
      id: true,
      _count: { select: { activities: true } },
    },
  });
  if (!category) return { success: false, error: "notFound" };

  if (category._count.activities > 0) {
    return {
      success: false,
      error: "categoryInUse",
      dependentActivities: category._count.activities,
    };
  }

  try {
    await prisma.activityCategory.delete({ where: { id } });
    return { success: true, id };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return { success: false, error: "notFound" };
    }
    throw error;
  }
}
