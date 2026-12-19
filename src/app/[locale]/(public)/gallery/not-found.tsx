import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { Link } from "@/i18n/navigation";

export default async function GalleryNotFound() {
  const locale = await getRootLocale();
  const copy = locale === "my" ? my.Public.galleryPage : en.Public.galleryPage;

  return (
    <section className="bg-[var(--nmec-cream)]">
      <div className="mx-auto max-w-[1216px] px-6 py-16 text-center">
        <p className="section-index">{copy.hero.eyebrow}</p>
        <h1 className="mt-3 text-[30px] font-bold md:text-[38px]">{copy.notFoundTitle}</h1>
        <p className="mt-3 text-[var(--nmec-muted)]">{copy.notFoundDescription}</p>
        <Link className="dark-button mt-6" href="/gallery">{copy.notFoundBack}</Link>
      </div>
    </section>
  );
}
