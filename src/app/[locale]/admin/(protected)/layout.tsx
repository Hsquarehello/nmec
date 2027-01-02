import { locale as getRootLocale } from "next/root-params";
import { redirect } from "next/navigation";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { Link } from "@/i18n/navigation";
import { requireAdministrator } from "@/lib/auth/authorization";
import { LogoutButton } from "@/components/auth/logout-button";
import { AdminMobileNavigation } from "@/components/layout/admin-mobile-navigation";

export const instant = false;

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") redirect("/my");

  await requireAdministrator(locale);
  const copy = locale === "my" ? my.Admin.layout : en.Admin.layout;

  return (
    <div className="min-h-screen bg-[var(--nmec-cream)]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-6 md:block">
        <h2 className="text-xl font-bold text-[var(--nmec-forest)]">{copy.title}</h2>
        <nav className="mt-8 grid gap-2" aria-label={copy.title}>
          <Link className="rounded-sm px-3 py-2 font-semibold hover:bg-[var(--nmec-cream)]" href="/admin/dashboard">{copy.dashboard}</Link>
          <Link className="rounded-sm px-3 py-2 text-[var(--nmec-muted)]" href="/admin/activities">{copy.activities}</Link>
          <Link className="rounded-sm px-3 py-2 text-[var(--nmec-muted)]" href="/admin/categories">{copy.categories}</Link>
          <Link className="rounded-sm px-3 py-2 text-[var(--nmec-muted)]" href="/admin/gallery">{copy.gallery}</Link>
        </nav>
        <div className="mt-8 grid gap-3 border-t border-[var(--nmec-border)] pt-6 text-sm font-bold">
          <Link href="/" className="text-[var(--nmec-forest)]">{copy.viewPublicWebsite}</Link>
          <LogoutButton locale={locale} label={copy.logout} />
        </div>
      </aside>
      <div className="md:pl-64">
        <header className="relative flex h-16 items-center justify-between border-b border-[var(--nmec-border)] bg-[var(--nmec-paper)] px-4 sm:px-6">
          <AdminMobileNavigation
            locale={locale}
            title={copy.title}
            dashboard={copy.dashboard}
            activities={copy.activities}
            categories={copy.categories}
            gallery={copy.gallery}
            viewPublicWebsite={copy.viewPublicWebsite}
            logout={copy.logout}
          />
          <p className="hidden font-bold md:block">{copy.title}</p>
          <div className="hidden items-center gap-4 text-sm md:flex">
            <Link href="/" className="font-bold text-[var(--nmec-forest)]">{copy.viewPublicWebsite}</Link>
            <LogoutButton locale={locale} label={copy.logout} />
          </div>
        </header>
        <main className="px-6 py-8 md:px-10 md:py-10">{children}</main>
      </div>
    </div>
  );
}
