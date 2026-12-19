import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { Link } from "@/i18n/navigation";

export default async function PublicNotFound() {
  const locale = await getRootLocale();
  const copy = locale === "my" ? my.Public.notFound : en.Public.notFound;

  return (
    <section
      aria-labelledby="not-found-title"
      className="flex min-h-[55vh] items-center justify-center bg-[var(--nmec-cream)] px-6 py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="section-index">{copy.eyebrow}</p>
        <h1
          className="mt-4 text-3xl font-bold leading-tight md:text-5xl"
          id="not-found-title"
        >
          {copy.title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[var(--nmec-muted)]">
          {copy.description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link className="dark-button" href="/">
            {copy.home}
          </Link>
          <Link
            className="rounded-sm px-5 py-3 font-semibold text-[var(--nmec-forest)] underline decoration-[var(--nmec-forest)] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
            href="/activities"
          >
            {copy.activities}
          </Link>
        </div>
      </div>
    </section>
  );
}
