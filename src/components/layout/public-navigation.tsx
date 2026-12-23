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

function LanguageSwitcher({
  locale,
  pathname,
}: {
  locale: Locale;
  pathname: string;
}) {
  const alternateLocale = locale === "my" ? "en" : "my";

  return (
    <Link
      href={pathname}
      locale={alternateLocale}
      className="language-switcher"
    >
      <svg
        aria-hidden="true"
        className="h-[18px] w-[18px] shrink-0"
        fill="none"
        viewBox="0 0 20 20"
      >
        <circle cx="10" cy="10" r="7.5" />
        <path d="M2.8 10h14.4M10 2.5c2 2 3 4.5 3 7.5s-1 5.5-3 7.5c-2-2-3-4.5-3-7.5s1-5.5 3-7.5Z" />
      </svg>
      <span>{locale === "my" ? "English" : "မြန်မာ"}</span>
    </Link>
  );
}

export function PublicNavigation({
  locale,
  copy,
}: {
  locale: Locale;
  copy: NavigationCopy;
}) {
  const pathname = usePathname();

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
        <LanguageSwitcher locale={locale} pathname={pathname} />
      </nav>

      <nav className="md:hidden" aria-label={copy.navigation}>
        <LanguageSwitcher locale={locale} pathname={pathname} />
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
