import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { Link } from "@/i18n/navigation";
import { getAdminDashboardData } from "@/features/admin/queries/dashboard-data";

export const instant = false;

export default async function AdminDashboardPage() {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();

  const copy = locale === "my" ? my.Admin.dashboard : en.Admin.dashboard;
  const data = await getAdminDashboardData(locale);
  const metrics = [
    { label: copy.metrics.publishedActivities, value: data.counts.publishedActivities },
    { label: copy.metrics.draftActivities, value: data.counts.draftActivities },
    { label: copy.metrics.categories, value: data.counts.categories },
    { label: copy.metrics.albums, value: data.counts.albums },
    { label: copy.metrics.images, value: data.counts.images },
  ];
  const shortcuts = [
    { label: copy.shortcuts.createActivity, href: "/admin/activities/new" },
    { label: copy.shortcuts.manageActivities, href: "/admin/activities" },
    { label: copy.shortcuts.manageCategories, href: "/admin/categories" },
    { label: copy.shortcuts.manageGallery, href: "/admin/gallery" },
  ];
  const dateLocale = locale === "my" ? "my-MM" : "en-US";
  const dateFormatter = new Intl.DateTimeFormat(dateLocale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <section>
      <p className="section-index">{copy.eyebrow}</p>
      <h1 className="mt-3 text-3xl font-bold md:text-4xl">{copy.title}</h1>
      <p className="mt-3 max-w-2xl text-[var(--nmec-muted)]">{copy.description}</p>

      <section className="mt-8" aria-labelledby="dashboard-overview-title">
        <h2 id="dashboard-overview-title" className="text-xl font-bold">
          {copy.overview}
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-5">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-5"
            >
              <h3 className="text-sm font-semibold text-[var(--nmec-muted)]">
                {metric.label}
              </h3>
              <p className="mt-3 text-3xl font-bold text-[var(--nmec-forest)]">
                {metric.value.toLocaleString(dateLocale)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="dashboard-shortcuts-title">
        <h2 id="dashboard-shortcuts-title" className="text-xl font-bold">
          {copy.shortcuts.title}
        </h2>
        <nav className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label={copy.shortcuts.title}>
          {shortcuts.map((shortcut) => (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className="rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] px-4 py-4 font-semibold text-[var(--nmec-forest)] transition-colors hover:bg-[var(--nmec-cream)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nmec-forest)]"
            >
              {shortcut.label}
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="mt-10" aria-labelledby="dashboard-recent-title">
        <h2 id="dashboard-recent-title" className="text-xl font-bold">
          {copy.recent.title}
        </h2>
        {data.recentActivities.length > 0 ? (
          <ol className="mt-4 divide-y divide-[var(--nmec-border)] rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)]">
            {data.recentActivities.map((activity) => (
              <li
                key={activity.id}
                className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-semibold">{activity.title}</h3>
                  <time
                    className="mt-1 block text-sm text-[var(--nmec-muted)]"
                    dateTime={activity.createdAt.toISOString()}
                  >
                    {dateFormatter.format(activity.createdAt)}
                  </time>
                </div>
                <span className="w-fit rounded-full bg-[var(--nmec-cream)] px-3 py-1 text-xs font-bold">
                  {activity.status === "PUBLISHED"
                    ? copy.status.published
                    : copy.status.draft}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-5 text-[var(--nmec-muted)]">
            {copy.recent.empty}
          </p>
        )}
      </section>
    </section>
  );
}
