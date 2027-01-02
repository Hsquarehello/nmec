import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import { Link } from "@/i18n/navigation";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { getAdminGalleryAlbums } from "@/features/gallery/queries/admin-gallery";
import { setGalleryStatusAction } from "@/features/gallery/actions";
import { positiveIntegerSchema } from "@/lib/validation/common";
import { galleryStatusSchema } from "@/features/gallery/gallery-schema";

export const instant = false;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminGalleryPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
    status?: string | string[];
    search?: string | string[];
    error?: string | string[];
  }>;
}) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();

  const params = await searchParams;
  const pageText = firstValue(params.page) ?? "1";
  const parsedPage = positiveIntegerSchema.safeParse(pageText);
  if (!parsedPage.success) notFound();
  const page = parsedPage.data;

  const statusValue = firstValue(params.status);
  const parsedStatus = galleryStatusSchema.safeParse(statusValue);
  const status = parsedStatus.success ? parsedStatus.data : undefined;
  if (statusValue && !parsedStatus.success) notFound();

  const search = firstValue(params.search)?.trim().slice(0, 120) ?? "";
  const copy = locale === "my" ? my.Admin.gallery : en.Admin.gallery;
  const result = await getAdminGalleryAlbums(locale, { page, status, search });
  const pages = Math.max(1, Math.ceil(result.total / result.pageSize));
  if (page > pages) notFound();

  const errorValue = firstValue(params.error);
  const actionError =
    errorValue === "titleRequired" ||
    errorValue === "notFound" ||
    errorValue === "slugTaken"
      ? copy.errors[errorValue]
      : null;

  const pageLink = (targetPage: number) => {
    const query = new URLSearchParams({ page: String(targetPage) });
    if (status) query.set("status", status);
    if (search) query.set("search", search);
    return `/admin/gallery?${query.toString()}`;
  };

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-index">{copy.title}</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">{copy.title}</h1>
          <p className="mt-2 text-sm text-[var(--nmec-muted)]">{copy.description}</p>
        </div>
        <Link href="/admin/gallery/new" className="dark-button w-fit">{copy.create}</Link>
      </div>

      <form method="get" className="mt-7 grid gap-3 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-4 sm:grid-cols-[minmax(0,1fr)_200px_auto] sm:items-end">
        <label className="grid gap-2 text-sm font-bold" htmlFor="gallery-search">
          {copy.search}
          <input id="gallery-search" name="search" defaultValue={search} maxLength={120} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold" htmlFor="gallery-status-filter">
          {copy.statusFilter}
          <select id="gallery-status-filter" name="status" defaultValue={statusValue ?? ""} className="h-11 rounded-sm border border-[var(--nmec-border)] bg-white px-3 font-normal">
            <option value="">{copy.allStatuses}</option>
            <option value="DRAFT">{copy.draft}</option>
            <option value="PUBLISHED">{copy.published}</option>
          </select>
        </label>
        <button type="submit" className="dark-button h-11">{copy.searchButton}</button>
      </form>

      {actionError && (
        <p role="alert" className="mt-4 rounded-sm border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">{actionError}</p>
      )}

      {result.albums.length === 0 ? (
        <p className="mt-6 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-6 text-center text-[var(--nmec-muted)]">{copy.empty}</p>
      ) : (
        <ol className="mt-6 grid list-none gap-3 p-0">
          {result.albums.map((album) => (
            <li key={album.id} className="rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-4 md:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <h2 className="break-words text-lg font-bold">{album.title}</h2>
                  <p className="mt-1 break-all text-sm text-[var(--nmec-muted)]">/{album.slug}</p>
                  <p className="mt-2 text-sm text-[var(--nmec-muted)]">
                    {copy.imageCount.replace("{count}", String(album._count.images))}
                    {album.categoryName ? ` · ${copy.category}: ${album.categoryName}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--nmec-cream)] px-3 py-1 text-xs font-bold">
                    {album.status === "PUBLISHED" ? copy.published : copy.draft}
                  </span>
                  <Link href={`/admin/gallery/${album.id}/edit`} className="outline-button inline-flex h-10 items-center justify-center px-4 py-2 text-sm font-bold" aria-label={`${copy.edit}: ${album.title}`}>
                    {copy.edit}
                  </Link>
                  <form action={setGalleryStatusAction}>
                    <input type="hidden" name="id" value={album.id} />
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="status" value={album.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED"} />
                    <button type="submit" className="rounded-sm border border-[var(--nmec-border)] px-3 py-2 text-sm font-bold hover:bg-[var(--nmec-cream)]">
                      {album.status === "PUBLISHED" ? copy.unpublish : copy.publish}
                    </button>
                  </form>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}

      {pages > 1 && (
        <nav className="mt-6 flex items-center justify-between gap-4" aria-label={copy.page.replace("{page}", String(page)).replace("{pages}", String(pages))}>
          {page > 1 ? <Link className="outline-button inline-flex" href={pageLink(page - 1)}>← {copy.previous}</Link> : <span />}
          <span className="text-sm text-[var(--nmec-muted)]">{copy.page.replace("{page}", String(page)).replace("{pages}", String(pages))}</span>
          {page < pages ? <Link className="outline-button inline-flex" href={pageLink(page + 1)}>{copy.next} →</Link> : <span />}
        </nav>
      )}
    </section>
  );
}
