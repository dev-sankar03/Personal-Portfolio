import { Award as AwardIcon, Quote } from "lucide-react";
import { appreciations, awards } from "@/data/experience";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function Recognition() {
  return (
    <Section
      id="recognition"
      label="Recognition"
      title="Awards and appreciation"
      description="Two company awards, and the moments where the work was noticed by the people closest to it."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {awards.map((award, index) => (
          <Reveal key={award.title} delay={index * 0.05}>
            <article className="card relative h-full overflow-hidden p-7">
              <div
                aria-hidden
                className="absolute -top-16 -right-12 size-40 rounded-full opacity-[0.12] blur-2xl dark:opacity-25"
                style={{
                  background:
                    "radial-gradient(circle, var(--accent), transparent 70%)",
                }}
              />
              <div className="relative flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-border bg-bg">
                  <AwardIcon
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-5 text-brand-text"
                  />
                </span>
                <span className="font-mono text-xs text-muted">{award.year}</span>
              </div>
              <h3 className="relative mt-5 font-display text-xl font-semibold text-fg">
                {award.title}
              </h3>
              <p className="relative mt-2 text-pretty text-[0.9375rem] leading-relaxed text-muted">
                {award.detail}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-border bg-border sm:grid-cols-2">
        {appreciations.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.04} className="bg-bg">
            <article className="flex h-full gap-4 p-6">
              <Quote
                aria-hidden
                strokeWidth={1.5}
                className="mt-1 size-4 shrink-0 text-border-strong"
              />
              <div>
                <h3 className="font-display text-base font-semibold text-fg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-muted">
                  {item.detail}
                </p>
                <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.04em] text-muted uppercase">
                  {item.source} · {item.year}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
