import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { PublicActivityCard } from "@/features/activities/queries/public-activities";

export function ActivityCard({
  activity,
  locale,
  copy,
}: {
  activity: PublicActivityCard;
  locale: "my" | "en";
  copy: {
    viewDetails: string;
  };
}) {
  const title = locale === "en" ? activity.titleEn || activity.titleMy : activity.titleMy;
  const category = locale === "en"
    ? activity.category.nameEn || activity.category.nameMy
    : activity.category.nameMy;
  const imageAlt = locale === "en"
    ? activity.coverImage?.altTextEn || activity.coverImage?.altTextMy || title
    : activity.coverImage?.altTextMy || activity.coverImage?.altTextEn || title;
  const eventDate = activity.eventDate
    ? new Intl.DateTimeFormat(locale === "my" ? "my-MM" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(activity.eventDate)
    : null;

  return (
    <article className="public-card h-full overflow-hidden border bg-[var(--nmec-paper)]">
      <div className="relative h-[190px] md:h-[220px]">
        {activity.coverImage?.secureUrl ? (
          <Image
            src={activity.coverImage.secureUrl}
            alt={imageAlt}
            fill
            unoptimized
            sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 4.5rem) / 2), 389px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[var(--nmec-cream)] px-6 text-center text-sm font-bold text-[var(--nmec-forest)]">
            {title}
          </div>
        )}
      </div>
      <div className="p-5 md:p-6">
        <p className="text-xs font-bold text-[var(--nmec-forest)]">{category}</p>
        {eventDate && <p className="mt-1 text-xs text-[var(--nmec-muted)]">{eventDate}</p>}
        <h2 className="mt-3 text-xl font-bold leading-snug">{title}</h2>
        <Link className="mt-5 inline-flex text-sm font-bold text-[var(--nmec-forest)]" href={`/activities/${activity.slug}`}>
          {copy.viewDetails} <span aria-hidden="true" className="ml-1">→</span>
        </Link>
      </div>
    </article>
  );
}
