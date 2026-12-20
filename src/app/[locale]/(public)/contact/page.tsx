import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { PublicReveal } from "@/components/layout/public-reveal";

const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2385.7664954784827!2d96.14293778841171!3d23.632266535967354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37346cb20adad5d3%3A0x28846c91ae5c6172!2z4YCQ4YCA4YCx4YCs4YCE4YC64YC44YCQ4YCx4YCs4YCE4YC6IOGAlOGAruGAgOGAmuGAuuGAheGAgOGAuuGAm-GAr-GAtg!5e1!3m2!1smy!2sin!4v1797778707995!5m2!1smy!2sin";
const mapDirectionsUrl =
  "https://www.google.com/maps?q=23.632266535967354,96.14293778841171";

export default async function ContactPage() {
  const locale = await getRootLocale();
  const copy = locale === "my" ? my.Public : en.Public;
  const contactCopy = copy.contactPage;

  return (
    <>
      <section className="bg-[var(--nmec-charcoal)] text-white">
        <div className="mx-auto max-w-[1216px] px-6 py-12 md:py-16 xl:px-0">
          <PublicReveal>
            <p className="text-xs font-bold tracking-[0.16em] text-white/75 md:text-sm">
              {contactCopy.hero.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[850px] text-[34px] font-bold leading-tight md:text-[48px]">
              {contactCopy.hero.title}
            </h1>
            <p className="mt-3 max-w-[620px] text-sm leading-6 text-white/75 md:text-base">
              {contactCopy.hero.description}
            </p>
          </PublicReveal>
        </div>
      </section>

      <section className="bg-[var(--nmec-paper)]">
        <div className="mx-auto grid max-w-[1216px] gap-8 px-6 py-10 md:py-[72px] lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)] lg:gap-12 xl:px-0">
          <PublicReveal>
            <h2 className="text-[28px] font-bold leading-tight md:text-[36px]">
              {contactCopy.detailsTitle}
            </h2>
            <address className="mt-6 not-italic">
              <dl className="divide-y divide-[var(--nmec-border)] border-y border-[var(--nmec-border)]">
                <div className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-[var(--nmec-muted)]">
                    {copy.footer.address}
                  </dt>
                  <dd className="text-sm font-medium">{copy.footer.pending}</dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-[var(--nmec-muted)]">
                    {copy.footer.phone}
                  </dt>
                  <dd className="text-sm font-medium">{copy.footer.pending}</dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-[var(--nmec-muted)]">
                    {copy.footer.email}
                  </dt>
                  <dd className="text-sm font-medium">{copy.footer.pending}</dd>
                </div>
              </dl>
            </address>
          </PublicReveal>

          <PublicReveal delay={0.08}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-index">{contactCopy.locationTitle}</p>
                <h2 className="mt-2 text-2xl font-bold md:mt-3 md:text-3xl">
                  {copy.footer.address}
                </h2>
              </div>
              <a
                className="font-semibold text-[var(--nmec-forest)] underline decoration-[var(--nmec-forest)] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
                href={mapDirectionsUrl}
                rel="noreferrer"
                target="_blank"
              >
                {contactCopy.openMap}
                <span aria-hidden="true" className="ml-2">
                  ↗
                </span>
              </a>
            </div>
            <div className="mt-5 aspect-[4/3] overflow-hidden border border-[var(--nmec-border)] bg-[var(--nmec-cream)]">
              <iframe
                allowFullScreen
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                src={mapEmbedUrl}
                title={contactCopy.mapTitle}
              />
            </div>
          </PublicReveal>
        </div>
      </section>
    </>
  );
}
