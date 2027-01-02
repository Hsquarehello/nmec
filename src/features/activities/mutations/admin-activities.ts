import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { ContentStatus } from "@/generated/prisma/enums";
import { requireAdministrator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/db/prisma";
import type { ActivityInput, ActivityStatus } from "@/features/activities/validation";
import { publishedActivityRequirementsSchema } from "@/features/activities/activity-schema";

export type AdminActivityMutationResult =
  | { success: true; id: string }
  | {
      success: false;
      error: "slugTaken" | "categoryUnavailable" | "notFound";
    };

export async function saveAdminActivity(
  locale: "my" | "en",
  id: string | null,
  input: ActivityInput,
): Promise<AdminActivityMutationResult> {
  const administrator = await requireAdministrator(locale);

  const category = await prisma.activityCategory.findFirst({
    where: { id: input.categoryId, isActive: true },
    select: { id: true },
  });
  if (!category) return { success: false, error: "categoryUnavailable" };

  const existing = id
    ? await prisma.activity.findUnique({
        where: { id },
        select: { id: true, publishedAt: true },
      })
    : null;
  if (id && !existing) return { success: false, error: "notFound" };

  const duplicate = await prisma.activity.findFirst({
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
    summaryMy: input.summaryMy,
    summaryEn: input.summaryEn,
    eventDate: input.eventDate,
    participants: input.participants,
    gradeLevel: input.gradeLevel,
    categoryId: input.categoryId,
    status:
      input.status === "PUBLISHED"
        ? ContentStatus.PUBLISHED
        : ContentStatus.DRAFT,
    isFeatured: input.isFeatured,
    publishedAt:
      input.status === "PUBLISHED"
        ? existing?.publishedAt ?? new Date()
        : existing?.publishedAt ?? null,
  };

  try {
    const activity = existing
      ? await prisma.activity.update({
          where: { id: existing.id },
          data,
          select: { id: true },
        })
      : await prisma.activity.create({
          data: { ...data, createdById: administrator.adminId },
          select: { id: true },
        });

    return { success: true, id: activity.id };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") return { success: false, error: "slugTaken" };
      if (error.code === "P2003") return { success: false, error: "categoryUnavailable" };
    }
    throw error;
  }
}

export async function deleteAdminActivity(
  locale: "my" | "en",
  id: string,
) {
  await requireAdministrator(locale);
  try {
    await prisma.activity.delete({ where: { id } });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return false;
    }
    throw error;
  }
  return true;
}

export async function setAdminActivityStatus(
  locale: "my" | "en",
  id: string,
  status: ActivityStatus,
) {
  await requireAdministrator(locale);
  const current = await prisma.activity.findUnique({
    where: { id },
    select: {
      id: true,
      titleMy: true,
      descriptionMy: true,
      eventDate: true,
      publishedAt: true,
    },
  });
  if (!current) return { success: false as const, error: "notFound" as const };

  const publishRequirements = publishedActivityRequirementsSchema.safeParse({
    titleMy: current.titleMy,
    descriptionMy: current.descriptionMy,
    eventDate: current.eventDate,
  });
  if (status === "PUBLISHED" && !publishRequirements.success) {
    return { success: false as const, error: "publishFieldsRequired" as const };
  }

  const result = await prisma.activity.updateMany({
    where: { id },
    data: {
      status,
      publishedAt:
        status === "PUBLISHED"
          ? current.publishedAt ?? new Date()
          : current.publishedAt,
    },
  });

  return result.count === 1
    ? { success: true as const }
    : { success: false as const, error: "notFound" as const };
}
