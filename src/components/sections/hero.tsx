"use client";

import { motion } from "motion/react";
import { ArrowRight, FileClock, FileText } from "lucide-react";
import { hero, profile } from "@/data/profile";
import { Button, LinkButton } from "@/components/ui/button";
import { GridBackdrop } from "@/components/ui/grid-backdrop";
import { HeroPortrait } from "./hero-portrait";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const animation = {
    variants: stagger,
    initial: "hidden" as const,
    animate: "show" as const,
  };
  const item = { variants: rise };

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <GridBackdrop />

      <motion.div
        className="relative mx-auto w-full max-w-6xl px-6"
        {...animation}
      >
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-14">
          <motion.div {...item} className="order-first -mt-12 lg:order-last lg:mt-8 lg:self-start">
            <HeroPortrait />
          </motion.div>

          <div>
            <motion.p
              {...item}
              className="label-mono flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <span>{hero.greeting}</span>
              <span aria-hidden className="h-px w-8 bg-border-strong" />
              <span className="text-brand-text">{profile.title}</span>
            </motion.p>

            <motion.h1
              {...item}
              className="mt-7 max-w-4xl text-[length:var(--text-hero)]"
            >
              <span className="block">{hero.headline[0]}</span>
              <span className="block text-muted">{hero.headline[1]}</span>
            </motion.h1>

            <motion.p
              {...item}
              className="prose-body mt-8 max-w-2xl text-pretty"
            >
              {hero.supporting}
            </motion.p>

            <motion.p
              {...item}
              className="mt-4 max-w-2xl text-[0.9375rem] text-pretty text-muted"
            >
              {hero.description}
            </motion.p>

            <motion.div
              {...item}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <LinkButton href="/work" size="lg" className="group">
                Explore My Work
                <ArrowRight
                  aria-hidden
                  strokeWidth={2}
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </LinkButton>

              {profile.resumeUrl ? (
                <LinkButton
                  href={profile.resumeUrl}
                  variant="secondary"
                  size="lg"
                  external
                >
                  <FileText aria-hidden strokeWidth={2} className="size-4" />
                  View Resume
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </LinkButton>
              ) : (
                <Button
                  variant="secondary"
                  size="lg"
                  disabled
                  aria-disabled="true"
                  aria-label={`Résumé coming soon — email ${profile.email} for a copy`}
                  title={`Not published yet — email ${profile.email} for a copy`}
                >
                  <FileClock aria-hidden strokeWidth={2} className="size-4" />
                  Résumé coming soon
                </Button>
              )}
            </motion.div>
          </div>
        </div>

        <motion.dl
          {...item}
          className="mt-14 grid max-w-xl grid-cols-2 gap-y-8 border-t border-border pt-10"
        >
          <div className="readout-cell">
            <dt className="label-mono">Tenure</dt>
            <dd className="mt-2 font-display text-[0.9375rem] leading-snug font-medium text-fg">
              {profile.experienceLine}
            </dd>
          </div>
          <div className="readout-cell">
            <dt className="label-mono">Role</dt>
            <dd className="mt-2 font-display text-[0.9375rem] leading-snug font-medium text-fg">
              {profile.currentRole}
              <span className="block text-muted">{profile.company}</span>
            </dd>
          </div>
        </motion.dl>
      </motion.div>
    </section>
  );
}
