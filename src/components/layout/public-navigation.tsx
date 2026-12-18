"use client";

import { Link, usePathname } from "@/i18n/navigation";

type Locale = "en" | "my";

type NavigationCopy = {
  navigation: string;
  nav: {
    home: string;
    about: string;
    activities: string;
    gallery: string;
    contact: string;
  };
};

const navigationItems = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "activities", href: "/activities" },
  { label: "gallery", href: "/gallery" },
  { label: "contact", href: "/contact" },
] as const;

export function PublicNavigation({
  locale,
  copy,
}: {
  locale: Locale;
  copy: NavigationCopy;
}) {
  const pathname = usePathname();
  const alternateLocale = locale === "my" ? "en" : "my";

  return (
    <>
      <nav
        className="hidden items-center gap-4 md:flex lg:gap-7"
        aria-label={copy.navigation}
      >
        {navigationItems.map(({ label, href }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              className={`nav-link${active ? " nav-link-active" : ""}`}
              href={href}
              aria-current={active ? "page" : undefined}
            >
              {copy.nav[label]}
            </Link>
          );
        })}
        <Link
          href={pathname}
          locale={alternateLocale}
          className="flex h-10 w-[71px] items-center justify-center border border-[var(--nmec-border)] text-sm font-semibold"
        >
          {locale === "my" ? "English" : "မြန်မာ"}
        </Link>
      </nav>

      <nav className="md:hidden" aria-label={copy.navigation}>
        <Link
          href={pathname}
          locale={alternateLocale}
          className="flex h-10 w-[71px] items-center justify-center border border-[var(--nmec-border)] text-sm font-semibold"
        >
          {locale === "my" ? "English" : "မြန်မာ"}
        </Link>
      </nav>
    </>
  );
}

export function PublicMobileNavigation({
  copy,
}: {
  copy: NavigationCopy;
}) {
  const pathname = usePathname();

  return (
    <nav
      className="grid h-12 grid-cols-5 px-6 md:hidden"
      aria-label={copy.navigation}
    >
      {navigationItems.map(({ label, href }) => {
        const active = pathname === href;

        return (
          <Link
            key={href}
            className={`mobile-nav-link${active ? " mobile-nav-active" : ""}`}
            href={href}
            aria-current={active ? "page" : undefined}
          >
            {copy.nav[label]}
          </Link>
        );
      })}
    </nav>
  );
}
