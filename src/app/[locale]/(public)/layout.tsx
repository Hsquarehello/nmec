import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import {
  PublicMobileNavigation,
  PublicNavigation,
} from "@/components/layout/public-navigation";

type Locale = "en" | "my";

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getRootLocale();
  if (locale !== "en" && locale !== "my") {
    throw new Error(`Unsupported public locale: ${locale}`);
  }
  const currentLocale: Locale = locale;
  const copy = currentLocale === "my" ? my.Public : en.Public;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-[var(--nmec-paper)]">
        <div className="public-header-inner mx-auto flex h-[54px] max-w-[1216px] items-center justify-between px-6 md:h-20 xl:px-0">
          <Link href="/" className="flex items-center gap-3" aria-label={copy.brand}>
            <Image src="/images/school-icon.png" alt="" width={52} height={48} className="h-12 w-[52px] object-contain" />
            <span className="public-brand-name max-w-[150px] text-base font-bold leading-5">{copy.brand}</span>
          </Link>
          <PublicNavigation locale={currentLocale} copy={copy} />
        </div>
        <PublicMobileNavigation copy={copy} />
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-[var(--nmec-footer-bg)] text-[var(--nmec-footer-text)]">
        <div className="mx-auto max-w-[1216px] px-6 pb-8 pt-12 xl:px-0">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,1fr)] md:gap-8 xl:grid-cols-[455px_290px_375px] xl:gap-12">
            <div>
              <p className="text-lg font-bold">{copy.brand}</p>
            </div>
            <div>
              <p className="text-base font-bold">{copy.footer.quickLinks}</p>
              <nav className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm md:grid">
                <Link className="footer-link" href="/">{copy.nav.home}</Link>
                <Link className="footer-link" href="/about">{copy.nav.about}</Link>
                <Link className="footer-link" href="/activities">{copy.nav.activities}</Link>
                <Link className="footer-link" href="/gallery">{copy.nav.gallery}</Link>
                <Link className="footer-link" href="/contact">{copy.nav.contact}</Link>
              </nav>
            </div>
            <div>
              <p className="text-base font-bold">{copy.footer.contact}</p>
              <address className="mt-3 not-italic">
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                  <dt className="text-[var(--nmec-footer-muted)]">{copy.footer.address}</dt>
                  <dd className="text-[var(--nmec-footer-muted)]">{copy.footer.pending}</dd>
                  <dt className="text-[var(--nmec-footer-muted)]">{copy.footer.phone}</dt>
                  <dd className="text-[var(--nmec-footer-muted)]">{copy.footer.pending}</dd>
                  <dt className="text-[var(--nmec-footer-muted)]">{copy.footer.email}</dt>
                  <dd className="text-[var(--nmec-footer-muted)]">{copy.footer.pending}</dd>
                </dl>
              </address>
            </div>
          </div>
          <div className="mt-10 border-t border-[var(--nmec-footer-divider)] pt-6 text-xs text-[var(--nmec-footer-muted)]">
            © {copy.brand}. {copy.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
