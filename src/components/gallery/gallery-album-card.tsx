import Image from "next/image";
import { Link } from "@/i18n/navigation";

type GalleryAlbumCardData = {
  slug: string;
  titleMy: string;
  titleEn: string | null;
  coverImage: {
    secureUrl: string | null;
    altTextMy: string | null;
    altTextEn: string | null;
  } | null;
  category: { nameMy: string; nameEn: string | null } | null;
  _count: { images: number };
};

export function GalleryAlbumCard({
  album,
  locale,
  copy,
}: {
  album: GalleryAlbumCardData;
  locale: "my" | "en";
  copy: { imageCount: string };
}) {
  const title = locale === "en" ? album.titleEn || album.titleMy : album.titleMy;
  const category = album.category
    ? locale === "en"
      ? album.category.nameEn || album.category.nameMy
      : album.category.nameMy
    : null;
  const imageAlt = locale === "en"
    ? album.coverImage?.altTextEn || album.coverImage?.altTextMy || title
    : album.coverImage?.altTextMy || album.coverImage?.altTextEn || title;

  return (
    <article className="public-card h-full overflow-hidden border bg-[var(--nmec-paper)]">
      <Link
        href={`/gallery/${album.slug}`}
        className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)]"
        aria-label={title}
      >
        <div className="public-image relative h-[210px] bg-[var(--nmec-cream)] md:h-[250px]">
          {album.coverImage?.secureUrl ? (
            <Image
              src={album.coverImage.secureUrl}
              alt={imageAlt}
              fill
              unoptimized
              loading="lazy"
              sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 4.5rem) / 2), 389px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center text-lg font-bold text-[var(--nmec-forest)]">
              {title}
            </div>
          )}
        </div>
        <div className="p-5 md:p-6">
          {category && (
            <p className="text-xs font-bold text-[var(--nmec-forest)]">{category}</p>
          )}
          <h2 className="mt-2 text-xl font-bold leading-snug">{title}</h2>
          <p className="mt-3 text-sm text-[var(--nmec-muted)]">
            {copy.imageCount.replace("{count}", String(album._count.images))}
          </p>
        </div>
      </Link>
    </article>
  );
}
