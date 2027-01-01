import Image from "next/image";
import { PublicReveal } from "@/components/layout/public-reveal";

type SectionHeading = {
  index: string;
  title: string;
};

type AboutImageSectionProps = SectionHeading & {
  description: string;
  imageAlt: string;
  imageSrc: string;
  imageLoading?: "eager" | "lazy";
  imageSide?: "left" | "right";
};

type AboutCard = {
  title: string;
  description: string;
};

type AboutCardsSectionProps = SectionHeading & {
  cards: AboutCard[];
};

type AboutProfile = {
  name: string;
  role: string;
  biography: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

type AboutLeadershipSectionProps = SectionHeading & {
  profile: AboutProfile;
  portraitLabel: string;
};

function SectionTitle({ index, title }: SectionHeading) {
  return (
    <>
      <p className="section-index">{index}</p>
      <h2 className="mt-2 text-[30px] font-bold leading-tight md:mt-3 md:text-[38px]">
        {title}
      </h2>
    </>
  );
}

export function AboutImageSection({
  index,
  title,
  description,
  imageAlt,
  imageSrc,
  imageLoading = "lazy",
  imageSide = "left",
}: AboutImageSectionProps) {
  const imageOrder = imageSide === "right" ? "lg:order-2" : "";
  const contentOrder = imageSide === "right" ? "lg:order-1" : "";

  return (
    <section className="bg-[var(--nmec-paper)]">
      <div className="mx-auto grid max-w-[1216px] gap-6 px-6 py-10 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-[72px] xl:gap-16 xl:px-0">
        <PublicReveal
          className={`public-image relative h-[220px] md:h-[320px] ${imageOrder}`}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            loading={imageLoading}
            sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) 50vw, 576px"
            className="object-cover"
          />
        </PublicReveal>
        <PublicReveal className={contentOrder} delay={0.08}>
          <SectionTitle index={index} title={title} />
          <p className="mt-4 max-w-[520px] text-sm leading-7 text-[var(--nmec-muted)] md:text-base">
            {description}
          </p>
        </PublicReveal>
      </div>
    </section>
  );
}

export function AboutCardsSection({
  index,
  title,
  cards,
}: AboutCardsSectionProps) {
  return (
    <section className="bg-[var(--nmec-cream)]">
      <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
        <PublicReveal>
          <SectionTitle index={index} title={title} />
        </PublicReveal>
        <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
          {cards.map((card, cardIndex) => (
            <PublicReveal key={card.title} delay={cardIndex * 0.08}>
              <article className="public-card h-full border bg-[var(--nmec-paper)] p-5 md:p-6">
                <h3 className="text-lg font-bold md:text-xl">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--nmec-muted)]">
                  {card.description}
                </p>
              </article>
            </PublicReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutLeadershipSection({
  index,
  title,
  profile,
  portraitLabel,
}: AboutLeadershipSectionProps) {
  return (
    <section className="bg-[var(--nmec-paper)]">
      <div className="mx-auto max-w-[1216px] px-6 py-10 md:py-[72px] xl:px-0">
        <PublicReveal>
          <SectionTitle index={index} title={title} />
        </PublicReveal>
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(280px,0.75fr)_minmax(0,1.25fr)] lg:items-stretch">
          <PublicReveal delay={0.08}>
            {profile.imageSrc && profile.imageAlt ? (
              <div className="public-image relative aspect-[7/8] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[360px]">
                <Image
                  src={profile.imageSrc}
                  alt={profile.imageAlt}
                  width={profile.imageWidth ?? 640}
                  height={profile.imageHeight ?? 800}
                  sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) 36vw, 448px"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="flex aspect-[7/8] items-center justify-center border border-[var(--nmec-border)] bg-[var(--nmec-cream)] text-sm font-bold tracking-[0.08em] text-[var(--nmec-muted)] lg:aspect-auto lg:h-full lg:min-h-[360px]">
                {portraitLabel}
              </div>
            )}
          </PublicReveal>
          <PublicReveal>
            <article className="public-card h-full border bg-[var(--nmec-paper)] p-5 md:p-8">
              <p className="text-xs font-bold tracking-[0.12em] text-[var(--nmec-forest)]">
                {profile.role}
              </p>
              <h3 className="mt-2 text-2xl font-bold md:text-[28px]">
                {profile.name}
              </h3>
              <p className="mt-4 max-w-[680px] text-sm leading-7 text-[var(--nmec-muted)] md:text-base">
                {profile.biography}
              </p>
            </article>
          </PublicReveal>
        </div>
      </div>
    </section>
  );
}
