"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "@/i18n/navigation";

type PublicHeroCopy = {
  brand: string;
  hero: {
    eyebrow: string;
    description: string;
    about: string;
    activities: string;
    imageAlt: string;
  };
};

export function PublicHero({ copy }: { copy: PublicHeroCopy }) {
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
      };

  return (
    <section className="relative h-[438px] overflow-hidden md:h-[556px]">
      <motion.div
        className="absolute inset-0"
        initial={reduceMotion ? false : { opacity: 0.72, scale: 1.025 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/images/hero.png"
          alt={copy.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center]"
        />
      </motion.div>

      <motion.div
        className="hero-directional-overlay absolute inset-0"
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      <div className="relative mx-auto h-full max-w-[1216px] px-6 xl:px-0">
        <div className="max-w-[735px] pt-[38px] text-white md:pt-[117px]">
          <motion.p
            {...entrance}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="text-xs font-bold tracking-[0.22em] md:text-sm"
          >
            {copy.hero.eyebrow}
          </motion.p>
          <motion.h1
            {...entrance}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 max-w-[735px] text-[36px] font-bold leading-[1.18] md:text-[56px] md:leading-[1.05]"
          >
            {copy.brand}
          </motion.h1>
          <motion.p
            {...entrance}
            transition={{ duration: 0.65, delay: 0.24, ease: "easeOut" }}
            className="mt-5 max-w-[590px] text-base leading-7 text-white/90 md:mt-7"
          >
            {copy.hero.description}
          </motion.p>
          <motion.div
            {...entrance}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-2 md:flex md:gap-3"
          >
            <Link className="hero-button hero-button-primary" href="/about">
              {copy.hero.about} <span aria-hidden="true">→</span>
            </Link>
            <Link className="hero-button hero-button-secondary" href="/activities">
              {copy.hero.activities} <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
