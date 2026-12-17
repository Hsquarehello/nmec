import type { Metadata } from "next";
import { Noto_Sans_Myanmar } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { locale as getRootLocale } from "next/root-params";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import "../globals.css";

const notoSansMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  variable: "--font-myanmar",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nickel Monastic Education Centre",
  description: "Nickel Monastic Education Centre",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getRootLocale();

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body
        className={`${notoSansMyanmar.variable} min-h-screen antialiased`}
      >
        <NextIntlClientProvider messages={locale === "my" ? my : en}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
