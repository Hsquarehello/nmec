import Image from "next/image";
import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { Link } from "@/i18n/navigation";
import { PublicReveal } from "@/components/layout/public-reveal";
import { getPublishedGalleryAlbumBySlug } from "@/features/gallery/queries/public-gallery";

export const instant = false;

export default async function GalleryAlbumPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();

  const copy = locale === "my" ? my.Public.galleryPage : en.Public.galleryPage;
  const album = await getPublishedGalleryAlbumBySlug(slug);
  if (!album) notFound();

  const title = locale === "en" ? album.titleEn || album.titleMy : album.titleMy;
  const description =
    locale === "en"
      ? album.descriptionEn || album.descriptionMy
      : album.descriptionMy;
  const category = album.category
    ? locale === "en"
      ? album.category.nameEn || album.category.nameMy
      : album.category.nameMy
    : null;

  return (
    <>
      <section className="bg-[var(--nmec-charcoal)] text-white">
        <div className="mx-auto max-w-[1216px] px-6 py-12 md:py-16 xl:px-0">
          <Link className="inline-flex text-sm font-bold text-white/75" href="/gallery">
            ← {copy.back}
          </Link>
          <PublicReveal className="mt-5">
            {category && (
              <p className="text-xs font-bold tracking-[0.16em] text-white/75">
                {category}
              </p>
            )}
            <h1 className="mt-3 max-w-[850px] text-[34px] font-bold leading-tight md:text-[48px]">
              {title}
            </h1>
            {description && (
              <p className="mt-3 max-w-[720px] whitespace-pre-line text-sm leading-7 text-white/75 md:text-base">
                {description}
              </p>
            )}
          </PublicReveal>
        </div>
      </section>

      <section className="bg-[var(--nmec-cream)]">
        <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <h2 className="text-[30px] font-bold leading-tight md:text-[38px]">
            {copy.albumImages}
          </h2>
          <p className="mt-2 text-sm text-[var(--nmec-muted)]">
            {copy.imageCount.replace("{count}", String(album.images.length))}
          </p>

          {album.images.length === 0 ? (
            <p className="mt-6 border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-6 text-center text-[var(--nmec-muted)]">
              {copy.empty}
            </p>
          ) : (
            <ol className="mt-6 grid list-none gap-4 p-0 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {album.images.map((image, index) => {
                const altText = locale === "en"
                  ? image.altTextEn || image.altTextMy || `${title} ${index + 1}`
                  : image.altTextMy || image.altTextEn || `${title} ${index + 1}`;
                const caption = locale === "en"
                  ? image.captionEn || image.captionMy
                  : image.captionMy;

                return (
                  <li key={image.id}>
                    <PublicReveal className="h-full" delay={(index % 3) * 0.08}>
                      <figure className="public-card h-full overflow-hidden border bg-[var(--nmec-paper)]">
                        {image.secureUrl ? (
                          <a
                            href={image.secureUrl}
                            aria-label={`${copy.openPhoto}: ${altText}`}
                            className="public-image relative block h-[210px] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)] md:h-[250px]"
                          >
                            <Image
                              src={image.secureUrl}
                              alt={altText}
                              fill
                              unoptimized
                              loading="lazy"
                              sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 4.5rem) / 2), 389px"
                              className="object-cover"
                            />
                          </a>
                        ) : (
                          <div className="flex h-[210px] items-center justify-center bg-[var(--nmec-paper)] px-6 text-center text-sm text-[var(--nmec-muted)] md:h-[250px]">
                            {altText}
                          </div>
                        )}
                        {caption && (
                          <figcaption className="p-4 text-sm leading-6 text-[var(--nmec-muted)]">
                            {caption}
                          </figcaption>
                        )}
                      </figure>
                    </PublicReveal>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </section>
    </>
  );
}
