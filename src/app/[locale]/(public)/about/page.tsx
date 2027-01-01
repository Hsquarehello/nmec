import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import {
  AboutCardsSection,
  AboutImageSection,
  AboutLeadershipSection,
} from "@/components/about/about-sections";
import { Link } from "@/i18n/navigation";
import { PublicReveal } from "@/components/layout/public-reveal";

export default async function AboutPage() {
  const locale = await getRootLocale();
  const copy = locale === "my" ? my.Public.aboutPage : en.Public.aboutPage;
  const myCopy = my.Public.aboutPage;
  const fallbackProfile = (
    englishProfile: {
      name: string;
      role: string;
      biography: string;
      imageSrc: string;
      imageAlt: string;
      imageWidth: number;
      imageHeight: number;
    },
    myanmarProfile: {
      name: string;
      role: string;
      biography: string;
      imageSrc: string;
      imageAlt: string;
      imageWidth: number;
      imageHeight: number;
    },
  ) => ({
    name:
      englishProfile.name === "TBD" ? myanmarProfile.name : englishProfile.name,
    role:
      englishProfile.role === "TBD" ? myanmarProfile.role : englishProfile.role,
    biography:
      englishProfile.biography === "TBD"
        ? myanmarProfile.biography
        : englishProfile.biography,
    imageSrc: englishProfile.imageSrc,
    imageAlt: englishProfile.imageAlt,
    imageWidth: englishProfile.imageWidth,
    imageHeight: englishProfile.imageHeight,
  });
  const leadershipProfile =
    locale === "my"
      ? myCopy.leadership.profile
      : fallbackProfile(copy.leadership.profile, myCopy.leadership.profile);

  return (
    <>
      <section className="bg-[var(--nmec-charcoal)] text-white">
        <div className="mx-auto max-w-[1216px] px-6 py-12 md:py-16 xl:px-0">
          <PublicReveal>
            <p className="text-xs font-bold tracking-[0.16em] text-white/75 md:text-sm">
              {copy.hero.eyebrow}
            </p>
            <h1 className="mt-3 max-w-[850px] text-[34px] font-bold leading-tight md:text-[48px]">
              {copy.hero.title}
            </h1>
            <p className="mt-3 max-w-[620px] text-sm leading-6 text-white/75 md:text-base">
              {copy.hero.description}
            </p>
          </PublicReveal>
        </div>
      </section>

      <AboutImageSection
        {...copy.history}
        imageSrc="/images/home-about.png"
        imageLoading="eager"
      />

      <AboutCardsSection
        index={copy.purpose.index}
        title={copy.purpose.title}
        cards={[copy.purpose.mission, copy.purpose.vision]}
      />

      <AboutLeadershipSection
        index={copy.leadership.index}
        title={copy.leadership.title}
        profile={leadershipProfile}
        portraitLabel={copy.leadership.portraitLabel}
      />

      <AboutImageSection
        {...copy.approach}
        imageSrc="/images/hero.png"
        imageSide="right"
      />

      <AboutCardsSection
        index={copy.strengths.index}
        title={copy.strengths.title}
        cards={[copy.strengths.school, copy.strengths.facilities]}
      />

      <section className="bg-[var(--nmec-paper)]">
        <PublicReveal className="mx-auto px-6 py-10 md:max-w-[1216px] md:py-[72px] xl:px-0">
          <div className="public-contact-panel mx-auto flex min-h-[216px] max-w-[1216px] flex-col items-center justify-center px-6 text-center md:h-[271px]">
            <h2 className="text-[30px] font-bold leading-tight md:text-[38px]">
              {copy.contact.title}
            </h2>
            <p className="mt-3 max-w-[640px] text-sm leading-6 text-[var(--nmec-muted)] md:text-base">
              {copy.contact.description}
            </p>
            <Link className="dark-button mt-6" href="/contact">
              {copy.contact.button} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </PublicReveal>
      </section>
    </>
  );
}
