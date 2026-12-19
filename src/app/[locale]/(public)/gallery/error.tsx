"use client";

import { useTranslations } from "next-intl";

export default function GalleryError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const t = useTranslations("Public.galleryPage");

  return (
    <section className="bg-[var(--nmec-cream)]">
      <div className="mx-auto max-w-[1216px] px-6 py-16 text-center">
        <h1 className="text-[30px] font-bold md:text-[38px]">{t("errorTitle")}</h1>
        <p className="mt-3 text-[var(--nmec-muted)]">{t("errorDescription")}</p>
        <button type="button" className="dark-button mt-6" onClick={retry}>
          {t("tryAgain")}
        </button>
      </div>
    </section>
  );
}
