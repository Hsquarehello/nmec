import type { Metadata } from "next";
import { Noto_Sans_Myanmar } from "next/font/google";
import Link from "next/link";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import NotFoundRedirect from "@/components/layout/not-found-redirect";
import "./globals.css";

const notoSansMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  variable: "--font-myanmar",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "404 - Page Not Found | Nickel Monastic Education Centre",
  description: "The requested page could not be found.",
};

export default function GlobalNotFound() {
  return (
    <html lang="my">
      <body
        className={`${notoSansMyanmar.variable} min-h-screen antialiased`}
      >
        <NotFoundRedirect />
        <main
          aria-labelledby="not-found-title"
          className="flex min-h-screen items-center justify-center bg-[var(--nmec-cream)] px-6 py-16"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-index">404</p>
            <h1
              className="mt-4 text-3xl font-bold leading-tight md:text-5xl"
              id="not-found-title"
              lang="en"
            >
              {en.Public.notFound.title}
            </h1>
            <p
              className="mt-3 text-xl font-semibold text-[var(--nmec-charcoal)]"
              lang="my"
            >
              {my.Public.notFound.title}
            </p>
            <p
              className="mx-auto mt-4 max-w-xl text-[var(--nmec-muted)]"
              lang="en"
            >
              {en.Public.notFound.description}
            </p>
            <p
              className="mx-auto mt-2 max-w-xl text-[var(--nmec-muted)]"
              lang="my"
            >
              {my.Public.notFound.description}
            </p>
            <p
              aria-live="polite"
              className="mt-4 text-sm text-[var(--nmec-muted)]"
              lang="en"
            >
              {en.Public.notFound.redirecting}
            </p>
            <p
              aria-live="polite"
              className="mt-1 text-sm text-[var(--nmec-muted)]"
              lang="my"
            >
              {my.Public.notFound.redirecting}
            </p>
            <nav
              aria-label="Choose a language and return to the website"
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link className="dark-button" href="/my" lang="my">
                {my.Public.notFound.home}
              </Link>
              <Link
                className="rounded-sm px-5 py-3 font-semibold text-[var(--nmec-forest)] underline decoration-[var(--nmec-forest)] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
                href="/en"
                lang="en"
              >
                {en.Public.notFound.home}
              </Link>
            </nav>
          </div>
        </main>
      </body>
    </html>
  );
}
