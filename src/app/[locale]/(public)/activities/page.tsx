import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { ActivityCard } from "@/components/activities/activity-card";
import { Link } from "@/i18n/navigation";
import {
  getPublicActivityCategories,
  getPublishedActivities,
} from "@/features/activities/queries/public-activities";
import { PublicReveal } from "@/components/layout/public-reveal";

export const instant = false;

export default async function ActivitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[]; category?: string | string[]; search?: string | string[] }>;
}) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();
  const copy = locale === "my" ? my.Public.activitiesPage : en.Public.activitiesPage;
  const params = await searchParams;
  const pageValue = Array.isArray(params.page) ? params.page[0] : params.page;
  const categoryValue = Array.isArray(params.category) ? params.category[0] : params.category;
  const searchValue = Array.isArray(params.search) ? params.search[0] : params.search;
  const page = Number.parseInt(pageValue ?? "1", 10);

  if (!Number.isInteger(page) || page < 1) notFound();

  const categories = await getPublicActivityCategories();
  if (categoryValue && !categories.some((category) => category.slug === categoryValue)) notFound();

  const { items, total, pageSize } = await getPublishedActivities({
    locale,
    page,
    pageSize: 12,
    categorySlug: categoryValue,
    search: searchValue,
  });
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (page > pages) notFound();

  const categoryLabel = (category: (typeof categories)[number]) =>
    locale === "en" ? category.nameEn || category.nameMy : category.nameMy;

  const filterParams = new URLSearchParams();
  if (categoryValue) filterParams.set("category", categoryValue);
  if (searchValue) filterParams.set("search", searchValue);

  return (
    <>
      <section className="bg-[var(--nmec-charcoal)] text-white">
        <div className="mx-auto max-w-[1216px] px-6 py-12 md:py-16 xl:px-0">
          <PublicReveal>
            <p className="text-xs font-bold tracking-[0.16em] text-white/75 md:text-sm">{copy.hero.eyebrow}</p>
            <h1 className="mt-3 max-w-[850px] text-[34px] font-bold leading-tight md:text-[48px]">{copy.hero.title}</h1>
            <p className="mt-3 max-w-[620px] text-sm leading-6 text-white/75 md:text-base">{copy.hero.description}</p>
          </PublicReveal>
        </div>
      </section>

      <section className="bg-[var(--nmec-cream)]">
        <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <form method="get" className="grid gap-3 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-4 md:grid-cols-[minmax(0,1fr)_minmax(240px,320px)_auto] md:items-end md:p-5">
            <label className="grid gap-2 text-sm font-bold">
              {copy.category}
              <select name="category" defaultValue={categoryValue ?? ""} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal">
                <option value="">{copy.filters.all}</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>{categoryLabel(category)}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              {copy.filters.searchLabel}
              <input name="search" defaultValue={searchValue ?? ""} placeholder={copy.filters.searchPlaceholder} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
            </label>
            <button type="submit" className="dark-button h-11">{copy.filters.search}</button>
          </form>

          {(categoryValue || searchValue) && (
            <Link className="mt-4 inline-flex text-sm font-bold text-[var(--nmec-forest)]" href="/activities">
              {copy.filters.clear} <span aria-hidden="true" className="ml-1">→</span>
            </Link>
          )}

          <p className="mt-8 text-sm text-[var(--nmec-muted)]">{copy.count.replace("{count}", String(total))}</p>
          {items.length === 0 ? (
            <PublicReveal className="mt-6 border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-8 text-center text-[var(--nmec-muted)]">
              {copy.empty}
            </PublicReveal>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {items.map((activity, index) => (
                <PublicReveal key={activity.id} className="h-full" delay={(index % 3) * 0.08}>
                  <ActivityCard activity={activity} locale={locale} copy={{ viewDetails: copy.viewDetails }} />
                </PublicReveal>
              ))}
            </div>
          )}

          {pages > 1 && (
            <nav className="mt-8 flex items-center justify-between gap-4" aria-label={copy.page.replace("{page}", String(page)).replace("{pages}", String(pages))}>
              {page > 1 ? (
                <Link className="outline-button inline-flex" href={`/activities?${new URLSearchParams({ ...Object.fromEntries(filterParams), page: String(page - 1) }).toString()}`}>
                  ← {copy.previous}
                </Link>
              ) : <span />}
              <span className="text-sm text-[var(--nmec-muted)]">{copy.page.replace("{page}", String(page)).replace("{pages}", String(pages))}</span>
              {page < pages ? (
                <Link className="outline-button inline-flex" href={`/activities?${new URLSearchParams({ ...Object.fromEntries(filterParams), page: String(page + 1) }).toString()}`}>
                  {copy.next} →
                </Link>
              ) : <span />}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
