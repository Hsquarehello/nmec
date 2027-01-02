"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { LogoutButton } from "@/components/auth/logout-button";

type AdminMobileNavigationProps = {
  locale: "my" | "en";
  title: string;
  dashboard: string;
  activities: string;
  categories: string;
  gallery: string;
  viewPublicWebsite: string;
  logout: string;
};

export function AdminMobileNavigation({
  locale,
  title,
  dashboard,
  activities,
  categories,
  gallery,
  viewPublicWebsite,
  logout,
}: AdminMobileNavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="admin-mobile-navigation"
        onClick={() => setOpen((current) => !current)}
        className="inline-flex h-10 items-center gap-2 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] px-3 text-sm font-bold text-[var(--nmec-forest)]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        {title}
      </button>

      {open && (
        <nav
          id="admin-mobile-navigation"
          aria-label={title}
          className="absolute left-0 right-0 top-16 z-30 border-b border-[var(--nmec-border)] bg-[var(--nmec-paper)] px-4 py-4 shadow-lg"
        >
          <div className="mx-auto grid max-w-[1216px] gap-1">
            <Link
              href="/admin/dashboard"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-3 text-sm font-bold hover:bg-[var(--nmec-cream)]"
            >
              {dashboard}
            </Link>
            <Link
              href="/admin/activities"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-3 text-sm font-semibold text-[var(--nmec-muted)] hover:bg-[var(--nmec-cream)]"
            >
              {activities}
            </Link>
            <Link
              href="/admin/categories"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-3 text-sm font-semibold text-[var(--nmec-muted)] hover:bg-[var(--nmec-cream)]"
            >
              {categories}
            </Link>
            <Link
              href="/admin/gallery"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-3 text-sm font-semibold text-[var(--nmec-muted)] hover:bg-[var(--nmec-cream)]"
            >
              {gallery}
            </Link>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-3 text-sm font-bold text-[var(--nmec-forest)] hover:bg-[var(--nmec-cream)]"
            >
              {viewPublicWebsite}
            </Link>
            <div className="px-3 py-3">
              <LogoutButton locale={locale} label={logout} />
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
