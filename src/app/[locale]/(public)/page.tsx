import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { PublicHero } from "@/components/layout/public-hero";
import { PublicReveal } from "@/components/layout/public-reveal";
import {
  getFeaturedPublishedActivities,
  getLatestPublishedActivities,
} from "@/features/activities/queries/public-activities";
import { getPublishedGalleryPreview } from "@/features/gallery/queries/public-gallery";

function formatActivityDate(date: Date | null, locale: "my" | "en") {
  if (!date) return null;
  return new Intl.DateTimeFormat(locale === "my" ? "my-MM" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default async function HomePage() {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") {
    return null;
  }
  const copy = locale === "my" ? my.Public : en.Public;
  const [featuredActivities, latestActivities, galleryAlbums] = await Promise.all([
    getFeaturedPublishedActivities(3),
    getLatestPublishedActivities(3),
    getPublishedGalleryPreview(3),
  ]);

  const localizedActivity = (activity: {
    titleMy: string;
    titleEn: string | null;
    summaryMy: string | null;
    summaryEn: string | null;
    descriptionMy: string;
    descriptionEn: string | null;
  }) => ({
    title: locale === "en"
      ? activity.titleEn || activity.titleMy
      : activity.titleMy,
    description: locale === "en"
      ? activity.summaryEn || activity.descriptionEn || activity.summaryMy || activity.descriptionMy
      : activity.summaryMy || activity.descriptionMy,
  });

  return (
    <>
      <PublicHero copy={{ brand: copy.brand, hero: copy.hero }} />

      <section className="bg-[var(--nmec-paper)]">
        <div className="mx-auto grid max-w-[1216px] gap-6 px-6 py-10 lg:grid-cols-2 xl:gap-16 xl:px-0 xl:py-[76px]">
          <PublicReveal className="public-image relative h-[190px] md:h-[304px]">
            <Image src="/images/home-about.png" alt={copy.about.imageAlt} fill sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) 50vw, 576px" className="object-cover" />
          </PublicReveal>
          <PublicReveal className="lg:flex lg:flex-col lg:justify-center" delay={0.08}>
            <p className="section-index">{copy.about.index}</p>
            <h2 className="mt-2 text-[34px] font-bold leading-tight md:mt-4 md:text-[44px]">{copy.about.title}</h2>
            <p className="mt-4 max-w-[450px] text-sm leading-6 text-[var(--nmec-muted)] md:text-base">{copy.about.description}</p>
            <Link className="dark-button mt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)] md:mt-8" href="/about">{copy.about.readMore} <span aria-hidden="true">→</span></Link>
          </PublicReveal>
        </div>
      </section>

      <section className="bg-[var(--nmec-cream)]">
        <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <PublicReveal>
            <p className="section-index">{copy.featured.index}</p>
            <h2 className="mt-2 text-[34px] font-bold leading-tight md:mt-4 md:text-[44px]">{copy.featured.title}</h2>
            <p className="mt-3 text-sm text-[var(--nmec-muted)] md:text-base">{copy.featured.description}</p>
          </PublicReveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {featuredActivities.map((activity, index) => {
              const localized = localizedActivity(activity);
              const date = formatActivityDate(activity.eventDate, locale);
              const altText = locale === "en"
                ? activity.coverImage?.altTextEn || activity.coverImage?.altTextMy || localized.title
                : activity.coverImage?.altTextMy || activity.coverImage?.altTextEn || localized.title;
              return (
              <PublicReveal key={activity.id} className="h-full" delay={index * 0.08}>
                <article className="public-card h-full overflow-hidden border bg-[var(--nmec-paper)]">
                  {activity.coverImage?.secureUrl ? (
                    <div className="relative h-[146px] md:h-[180px]">
                      <Image src={activity.coverImage.secureUrl} alt={altText} fill unoptimized sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 4.5rem) / 2), (max-width: 1279px) calc((100vw - 6rem) / 3), 389px" className="object-cover" />
                    </div>
                  ) : (
                    <div className="flex h-[146px] items-center justify-center bg-[var(--nmec-cream)] px-4 text-center font-bold text-[var(--nmec-forest)] md:h-[180px]">{localized.title}</div>
                  )}
                  <div className="p-4 md:p-6">
                    {date && <p className="text-xs text-[var(--nmec-muted)]">{date}</p>}
                    <h3 className="mt-2 text-xl font-bold">{localized.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--nmec-muted)]">{localized.description}</p>
                    <Link className="mt-4 inline-flex text-sm font-bold text-[var(--nmec-forest)]" href={`/activities/${activity.slug}`}>
                      {copy.featured.viewDetails} <span aria-hidden="true" className="ml-1">→</span>
                    </Link>
                  </div>
                </article>
              </PublicReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[var(--nmec-paper)]">
        <PublicReveal className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <p className="section-index">{copy.latest.index}</p>
          <h2 className="mt-2 text-[34px] font-bold leading-tight md:mt-4 md:text-[44px]">{copy.latest.title}</h2>
          <p className="mt-3 text-sm text-[var(--nmec-muted)]">{copy.latest.description}</p>
          <div className="mt-8 border-y border-[var(--nmec-border)]">
            {latestActivities.map((activity, index) => {
              const localized = localizedActivity(activity);
              const date = formatActivityDate(activity.eventDate, locale);
              return (
              <Link key={activity.id} href={`/activities/${activity.slug}`} className="public-list-row flex items-center gap-3 border-b border-[var(--nmec-border)] px-2 py-3 last:border-b-0 md:min-h-[76px] md:gap-4 xl:gap-6">
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-[var(--nmec-border)] bg-[var(--nmec-cream)] text-xs font-bold text-[var(--nmec-forest)] md:h-[46px] md:w-[46px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold">{localized.title}</span>
                  <span className="mt-1 block truncate text-xs text-[var(--nmec-muted)] md:text-sm">{[date, localized.description].filter(Boolean).join(" · ")}</span>
                </span>
              </Link>
              );
            })}
          </div>
          <Link className="dark-button mt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)]" href="/activities">{copy.latest.viewAll} <span aria-hidden="true">→</span></Link>
        </PublicReveal>
      </section>

      <section className="bg-[var(--nmec-cream)]">
        <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <PublicReveal className="flex items-end justify-between">
            <div>
              <p className="section-index">{copy.gallery.index}</p>
              <h2 className="mt-2 text-[34px] font-bold leading-tight md:mt-4 md:text-[44px]">{copy.gallery.title}</h2>
            </div>
            <Link className="dark-button gallery-view-all-desktop focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)]" href="/gallery">{copy.gallery.viewAll} <span aria-hidden="true">→</span></Link>
          </PublicReveal>
          <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3 lg:gap-6">
            {galleryAlbums.map((album, index) => {
              const previewImage = album.coverImage || album.images[0] || null;
              const title = locale === "en" ? album.titleEn || album.titleMy : album.titleMy;
              const altText = previewImage
                ? locale === "en"
                  ? previewImage.altTextEn || previewImage.altTextMy || title
                  : previewImage.altTextMy || previewImage.altTextEn || title
                : title;
              return (
              <PublicReveal
                key={album.id}
                delay={index * 0.08}
                className={`public-gallery-item relative overflow-hidden ${index === 0 ? "col-span-2 h-[174px] md:h-[220px] lg:col-span-1 lg:h-[224px]" : "h-[112px] md:h-[180px] lg:h-[224px]"}`}
              >
                {previewImage?.secureUrl ? (
                  <Link href={`/gallery/${album.slug}`} aria-label={title} className="absolute inset-0">
                    <Image
                      src={previewImage.secureUrl}
                      alt={altText}
                      fill
                      unoptimized
                      sizes={index === 0
                        ? "(max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) calc((100vw - 6rem) / 3), 389px"
                        : "(max-width: 767px) calc((100vw - 4.5rem) / 2), (max-width: 1023px) calc((100vw - 4.5rem) / 2), (max-width: 1279px) calc((100vw - 6rem) / 3), 389px"}
                      className="object-cover"
                    />
                  </Link>
                ) : (
                  <div className="flex h-full items-center justify-center bg-[var(--nmec-cream)] px-4 text-center font-bold text-[var(--nmec-forest)]">{title}</div>
                )}
              </PublicReveal>
              );
            })}
          </div>
          <Link className="dark-button gallery-view-all-mobile focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)]" href="/gallery">{copy.gallery.viewAll} <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="bg-[var(--nmec-paper)]">
        <PublicReveal className="mx-auto px-6 py-10 md:max-w-[1216px] md:py-[72px] xl:px-0">
          <div className="public-contact-panel mx-auto flex min-h-[216px] max-w-[1216px] flex-col items-center justify-center px-6 text-center md:h-[271px]">
            <p className="section-index">{copy.contact.index}</p>
            <h2 className="mt-3 text-[34px] font-bold leading-tight md:text-[44px]">{copy.contact.title}</h2>
            <p className="mt-3 text-sm leading-6 text-[var(--nmec-muted)]">{copy.contact.description}</p>
            <Link className="dark-button mt-6" href="/contact">{copy.contact.button} <span aria-hidden="true">→</span></Link>
          </div>
        </PublicReveal>
      </section>
    </>
  );
}
