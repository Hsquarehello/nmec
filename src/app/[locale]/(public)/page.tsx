import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { PublicHero } from "@/components/layout/public-hero";
import { PublicReveal } from "@/components/layout/public-reveal";

const featuredActivities = [
  { date: "12 Dec 2026", title: "Community Service Day", description: "Students and teachers work together in a meaningful community activity." },
  { date: "08 Dec 2026", title: "Monastic Youth Gathering", description: "A gathering focused on learning, mindfulness, and friendship." },
  { date: "02 Dec 2026", title: "Buddhist Cultural Day", description: "Celebrating traditions, music, art, and shared school values." },
];

export default async function HomePage() {
  const locale = await getRootLocale();
  const copy = locale === "my" ? my.Public : en.Public;

  return (
    <>
      <PublicHero copy={{ brand: copy.brand, hero: copy.hero }} />

      <section className="bg-[var(--nmec-paper)]">
        <div className="mx-auto grid max-w-[1216px] gap-6 px-6 py-10 lg:grid-cols-2 xl:gap-16 xl:px-0 xl:py-[76px]">
          <PublicReveal className="public-image relative h-[190px] md:h-[304px]">
            <Image src="/images/home-about.png" alt={copy.about.imageAlt} fill sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) 50vw, 576px" className="object-cover" />
          </PublicReveal>
          <PublicReveal className="lg:flex lg:flex-col lg:justify-center" delay={0.08}>
            <p className="section-index">{copy.about.index}</p>
            <h2 className="mt-2 text-[34px] font-bold leading-tight md:mt-4 md:text-[44px]">{copy.about.title}</h2>
            <p className="mt-4 max-w-[450px] text-sm leading-6 text-[var(--nmec-muted)] md:text-base">{copy.about.description}</p>
            <Link className="dark-button mt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)] md:mt-8" href="/about">{copy.about.readMore} <span aria-hidden="true">→</span></Link>
          </PublicReveal>
        </div>
      </section>

      <section className="bg-[var(--nmec-cream)]">
        <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <PublicReveal>
            <p className="section-index">{copy.featured.index}</p>
            <h2 className="mt-2 text-[34px] font-bold leading-tight md:mt-4 md:text-[44px]">{copy.featured.title}</h2>
            <p className="mt-3 text-sm text-[var(--nmec-muted)] md:text-base">{copy.featured.description}</p>
          </PublicReveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {featuredActivities.map((activity, index) => (
              <PublicReveal key={activity.title} className="h-full" delay={index * 0.08}>
                <article className="public-card h-full overflow-hidden border bg-[var(--nmec-paper)]">
                  <div className="relative h-[146px] md:h-[180px]">
                    <Image src="/images/hero.png" alt="" fill sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 4.5rem) / 2), (max-width: 1279px) calc((100vw - 6rem) / 3), 389px" className="object-cover" />
                  </div>
                  <div className="p-4 md:p-6">
                    <p className="text-xs text-[var(--nmec-muted)]">{activity.date}</p>
                    <h3 className="mt-2 text-xl font-bold">{activity.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--nmec-muted)]">{activity.description}</p>
                    <Link className="mt-4 inline-flex text-sm font-bold text-[var(--nmec-forest)]" href="/activities">
                      {copy.featured.viewDetails} <span aria-hidden="true" className="ml-1">→</span>
                    </Link>
                  </div>
                </article>
              </PublicReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--nmec-paper)]">
        <PublicReveal className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <p className="section-index">{copy.latest.index}</p>
          <h2 className="mt-2 text-[34px] font-bold leading-tight md:mt-4 md:text-[44px]">{copy.latest.title}</h2>
          <p className="mt-3 text-sm text-[var(--nmec-muted)]">{copy.latest.description}</p>
          <div className="mt-8 border-y border-[var(--nmec-border)]">
            {featuredActivities.map((activity, index) => (
              <Link key={activity.title} href="/activities" className="public-list-row flex items-center gap-3 border-b border-[var(--nmec-border)] px-2 py-3 last:border-b-0 md:min-h-[76px] md:gap-4 xl:gap-6">
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-[var(--nmec-border)] bg-[var(--nmec-cream)] text-xs font-bold text-[var(--nmec-forest)] md:h-[46px] md:w-[46px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold">{activity.title}</span>
                  <span className="mt-1 block truncate text-xs text-[var(--nmec-muted)] md:text-sm">{activity.date} · {activity.description}</span>
                </span>
              </Link>
            ))}
          </div>
          <Link className="dark-button mt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)]" href="/activities">{copy.latest.viewAll} <span aria-hidden="true">→</span></Link>
        </PublicReveal>
      </section>

      <section className="bg-[var(--nmec-cream)]">
        <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
          <PublicReveal className="flex items-end justify-between">
            <div>
              <p className="section-index">{copy.gallery.index}</p>
              <h2 className="mt-2 text-[34px] font-bold leading-tight md:mt-4 md:text-[44px]">{copy.gallery.title}</h2>
            </div>
            <Link className="dark-button gallery-view-all-desktop focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)]" href="/gallery">{copy.gallery.viewAll} <span aria-hidden="true">→</span></Link>
          </PublicReveal>
          <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3 lg:gap-6">
            {[1, 2, 3].map((item) => (
              <PublicReveal
                key={item}
                delay={(item - 1) * 0.08}
                className={`public-gallery-item relative overflow-hidden ${item === 1 ? "col-span-2 h-[174px] md:h-[220px] lg:col-span-1 lg:h-[224px]" : "h-[112px] md:h-[180px] lg:h-[224px]"}`}
              >
                <Image
                  src={item === 1 ? "/images/hero.png" : "/images/home-about.png"}
                  alt={copy.gallery.imageAlt.replace("{number}", String(item))}
                  fill
                  sizes={item === 1
                    ? "(max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) calc((100vw - 6rem) / 3), 389px"
                    : "(max-width: 767px) calc((100vw - 4.5rem) / 2), (max-width: 1023px) calc((100vw - 4.5rem) / 2), (max-width: 1279px) calc((100vw - 6rem) / 3), 389px"}
                  className="object-cover"
                />
              </PublicReveal>
            ))}
          </div>
          <Link className="dark-button gallery-view-all-mobile focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nmec-forest)]" href="/gallery">{copy.gallery.viewAll} <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="bg-[var(--nmec-paper)]">
        <PublicReveal className="mx-auto px-6 py-10 md:max-w-[1216px] md:py-[72px] xl:px-0">
          <div className="public-contact-panel mx-auto flex min-h-[216px] max-w-[1216px] flex-col items-center justify-center px-6 text-center md:h-[271px]">
            <p className="section-index">{copy.contact.index}</p>
            <h2 className="mt-3 text-[34px] font-bold leading-tight md:text-[44px]">{copy.contact.title}</h2>
            <p className="mt-3 text-sm leading-6 text-[var(--nmec-muted)]">{copy.contact.description}</p>
            <Link className="dark-button mt-6" href="/contact">{copy.contact.button} <span aria-hidden="true">→</span></Link>
          </div>
        </PublicReveal>
      </section>
    </>
  );
}
