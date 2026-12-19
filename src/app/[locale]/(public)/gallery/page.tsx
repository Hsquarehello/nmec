import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { GalleryAlbumCard } from "@/components/gallery/gallery-album-card";
import { Link } from "@/i18n/navigation";
import { getPublishedGalleryAlbums } from "@/features/gallery/queries/public-gallery";
import { PublicReveal } from "@/components/layout/public-reveal";

export const instant = false;

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();

  const copy = locale === "my" ? my.Public.galleryPage : en.Public.galleryPage;
  const params = await searchParams;
  const pageValue = Array.isArray(params.page) ? params.page[0] : params.page;
  const pageText = pageValue ?? "1";
  if (!/^[1-9]\d*$/.test(pageText)) notFound();

  const page = Number(pageText);
  if (!Number.isSafeInteger(page)) notFound();

  const { albums, total, pageSize } = await getPublishedGalleryAlbums({
    page,
    pageSize: 12,
  });
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (page > pages) notFound();

  return (
    <>
      <section className="bg-[var(--nmec-charcoal)] text-white">
        <div className="mx-auto max-w-[1216px] px-6 py-12 md:py-16 xl:px-0">
          <PublicReveal>
            <p className="text-xs font-bold tracking-[0.16em] text-white/75 md:text-sm">
              {copy.hero.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[850px] text-[34px] font-bold leading-tight md:text-[48px]">
              {copy.hero.title}
            </h1>
            <p className="mt-3 max-w-[620px] text-sm leading-6 text-white/75 md:text-base">
              {copy.hero.description}
            </p>
          </PublicReveal>
        </div>
      </section>

      <section className="bg-[var(--nmec-cream)]">
        <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <p className="text-sm text-[var(--nmec-muted)]">
            {copy.albumCount.replace("{count}", String(total))}
          </p>

          {albums.length === 0 ? (
            <PublicReveal className="mt-6 border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-8 text-center text-[var(--nmec-muted)]">
              {copy.empty}
            </PublicReveal>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {albums.map((album, index) => (
                <PublicReveal
                  key={album.id}
                  className="h-full"
                  delay={(index % 3) * 0.08}
                >
                  <GalleryAlbumCard
                    album={album}
                    locale={locale}
                    copy={{ imageCount: copy.imageCount }}
                  />
                </PublicReveal>
              ))}
            </div>
          )}

          {pages > 1 && (
            <nav
              className="mt-8 flex items-center justify-between gap-4"
              aria-label={copy.page
                .replace("{page}", String(page))
                .replace("{pages}", String(pages))}
            >
              {page > 1 ? (
                <Link
                  className="outline-button inline-flex"
                  href={`/gallery?page=${page - 1}`}
                >
                  ← {copy.previousPage}
                </Link>
              ) : (
                <span />
              )}
              <span className="text-sm text-[var(--nmec-muted)]">
                {copy.page
                  .replace("{page}", String(page))
                  .replace("{pages}", String(pages))}
              </span>
              {page < pages ? (
                <Link
                  className="outline-button inline-flex"
                  href={`/gallery?page=${page + 1}`}
                >
                  {copy.nextPage} →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
