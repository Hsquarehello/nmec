import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import { Link } from "@/i18n/navigation";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { getAdminCategories } from "@/features/categories/queries/admin-categories";

export const instant = false;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string | string[];
    error?: string | string[];
    count?: string | string[];
  }>;
}) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();

  const params = await searchParams;
  const search = firstValue(params.search)?.trim().slice(0, 120) ?? "";
  const copy = locale === "my" ? my.Admin.categories : en.Admin.categories;
  const categories = await getAdminCategories(locale, search);

  const errorValue = firstValue(params.error);
  const countValue = firstValue(params.count);
  let actionError: string | null = null;
  if (errorValue === "slugTaken") actionError = copy.errors.slugTaken;
  if (errorValue === "notFound") actionError = copy.errors.notFound;
  if (errorValue === "categoryInUse") {
    actionError = copy.errors.categoryInUse.replace(
      "{count}",
      countValue && /^\d+$/.test(countValue) ? countValue : "0",
    );
  }

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-index">{copy.title}</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">{copy.title}</h1>
          <p className="mt-2 text-sm text-[var(--nmec-muted)]">{copy.description}</p>
        </div>
        <Link href="/admin/categories/new" className="dark-button w-fit">
          {copy.create}
        </Link>
      </div>

      <form
        method="get"
        className="mt-7 flex flex-col gap-3 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-4 sm:flex-row sm:items-end"
      >
        <label
          className="grid flex-1 gap-2 text-sm font-bold"
          htmlFor="category-search"
        >
          {copy.search}
          <input
            id="category-search"
            name="search"
            defaultValue={search}
            maxLength={120}
            className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal"
          />
        </label>
        <button type="submit" className="dark-button h-11">
          {copy.searchButton}
        </button>
      </form>

      {actionError && (
        <p
          role="alert"
          className="mt-4 rounded-sm border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900"
        >
          {actionError}
        </p>
      )}

      {categories.length === 0 ? (
        <p className="mt-6 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-6 text-center text-[var(--nmec-muted)]">
          {copy.empty}
        </p>
      ) : (
        <ol className="mt-6 grid list-none gap-3 p-0">
          {categories.map((category) => (
            <li
              key={category.id}
              className="rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-4 md:p-5"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <h2 className="break-words text-lg font-bold">
                    {category.name}
                  </h2>
                  <p className="mt-1 break-all text-sm text-[var(--nmec-muted)]">
                    /{category.slug}
                  </p>
                  <p className="mt-2 text-sm text-[var(--nmec-muted)]">
                    {copy.activityCount.replace(
                      "{count}",
                      String(category._count.activities),
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--nmec-cream)] px-3 py-1 text-xs font-bold">
                    {category.isActive ? copy.active : copy.inactive}
                  </span>
                  <Link
                    href={`/admin/categories/${category.id}/edit`}
                    className="outline-button inline-flex h-10 items-center justify-center px-4 py-2 text-sm font-bold"
                    aria-label={`${copy.edit}: ${category.name}`}
                  >
                    {copy.edit}
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
