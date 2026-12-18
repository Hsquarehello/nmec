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
