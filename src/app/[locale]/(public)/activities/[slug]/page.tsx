import Image from "next/image";
import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { Link } from "@/i18n/navigation";
import { PublicReveal } from "@/components/layout/public-reveal";
import {
  getPublicActivityBySlug,
  getRelatedPublishedActivities,
} from "@/features/activities/queries/public-activities";

export const instant = false;

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();
  const copy = locale === "my" ? my.Public.activitiesPage : en.Public.activitiesPage;
  const activity = await getPublicActivityBySlug(slug);
  if (!activity) notFound();

  const title = locale === "en" ? activity.titleEn || activity.titleMy : activity.titleMy;
  const description =
    locale === "en"
      ? activity.descriptionEn || activity.descriptionMy
      : activity.descriptionMy;
  const category =
    locale === "en"
      ? activity.category.nameEn || activity.category.nameMy
      : activity.category.nameMy;
  const eventDate = activity.eventDate
    ? new Intl.DateTimeFormat(locale === "my" ? "my-MM" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(activity.eventDate)
    : null;

  const related = await getRelatedPublishedActivities(activity.id, activity.categoryId);

  return (
    <>
      <section className="bg-[var(--nmec-charcoal)] text-white">
        <div className="mx-auto max-w-[1216px] px-6 py-12 md:py-16 xl:px-0">
          <Link className="inline-flex text-sm font-bold text-white/75" href="/activities">
            ← {copy.detail.back}
          </Link>
          <PublicReveal className="mt-5">
            <p className="text-xs font-bold tracking-[0.16em] text-white/75">{category}</p>
            <h1 className="mt-3 max-w-[850px] text-[34px] font-bold leading-tight md:text-[48px]">{title}</h1>
          </PublicReveal>
        </div>
      </section>

      <section className="bg-[var(--nmec-cream)]">
        <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          {activity.coverImage?.secureUrl ? (
            <PublicReveal className="public-image relative h-[220px] md:h-[430px]">
              <Image
                src={activity.coverImage.secureUrl}
                alt={
                  locale === "en"
                    ? activity.coverImage.altTextEn || activity.coverImage.altTextMy || title
                    : activity.coverImage.altTextMy || activity.coverImage.altTextEn || title
                }
                fill
                loading="eager"
                unoptimized
                sizes="(max-width: 1279px) calc(100vw - 3rem), 1216px"
                className="object-cover"
              />
            </PublicReveal>
          ) : (
            <div className="flex h-[220px] items-center justify-center border border-[var(--nmec-border)] bg-[var(--nmec-paper)] px-6 text-center text-xl font-bold text-[var(--nmec-forest)] md:h-[430px]">
              {title}
            </div>
          )}

          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">
            <PublicReveal delay={0.08}>
              <p className="whitespace-pre-line text-sm leading-8 text-[var(--nmec-charcoal)] md:text-base">
                {description}
              </p>
            </PublicReveal>
            <aside className="h-fit border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-5 md:p-6">
              <dl className="grid gap-4 text-sm">
                <div>
                  <dt className="font-bold text-[var(--nmec-forest)]">{copy.category}</dt>
                  <dd className="mt-1 text-[var(--nmec-muted)]">{category}</dd>
                </div>
                {eventDate && (
                  <div>
                    <dt className="font-bold text-[var(--nmec-forest)]">{copy.date}</dt>
                    <dd className="mt-1 text-[var(--nmec-muted)]">{eventDate}</dd>
                  </div>
                )}
                {activity.participants && (
                  <div>
                    <dt className="font-bold text-[var(--nmec-forest)]">{copy.participants}</dt>
                    <dd className="mt-1 text-[var(--nmec-muted)]">{activity.participants}</dd>
                  </div>
                )}
                {activity.gradeLevel && (
                  <div>
                    <dt className="font-bold text-[var(--nmec-forest)]">{copy.detail.gradeLevel}</dt>
                    <dd className="mt-1 text-[var(--nmec-muted)]">{activity.gradeLevel}</dd>
                  </div>
                )}
              </dl>
            </aside>
          </div>

          {activity.images.length > 0 && (
            <div className="mt-12">
              <h2 className="text-[30px] font-bold leading-tight md:text-[38px]">{copy.detail.photos}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {activity.images.map((image, index) => (
                  <PublicReveal key={image.id} className="public-image relative h-[180px] md:h-[220px]" delay={(index % 3) * 0.08}>
                    {image.secureUrl && (
                      <Image
                        src={image.secureUrl}
                        alt={
                          locale === "en"
                            ? image.altTextEn || image.altTextMy || `${title} ${index + 1}`
                            : image.altTextMy || image.altTextEn || `${title} ${index + 1}`
                        }
                        fill
                        unoptimized
                        sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 4.5rem) / 2), 389px"
                        className="object-cover"
                      />
                    )}
                  </PublicReveal>
                ))}
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-[30px] font-bold leading-tight md:text-[38px]">{copy.detail.related}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {related.map((item, index) => {
                  const itemTitle = locale === "en" ? item.titleEn || item.titleMy : item.titleMy;
                  const itemCategory = locale === "en"
                    ? item.category.nameEn || item.category.nameMy
                    : item.category.nameMy;
                  return (
                    <PublicReveal key={item.id} className="h-full" delay={index * 0.08}>
                      <article className="public-card h-full border bg-[var(--nmec-paper)] p-5">
                        <p className="text-xs font-bold text-[var(--nmec-forest)]">{itemCategory}</p>
                        <h3 className="mt-2 text-lg font-bold">{itemTitle}</h3>
                        <Link className="mt-4 inline-flex text-sm font-bold text-[var(--nmec-forest)]" href={`/activities/${item.slug}`}>
                          {copy.viewDetails} <span aria-hidden="true" className="ml-1">→</span>
                        </Link>
                      </article>
                    </PublicReveal>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
