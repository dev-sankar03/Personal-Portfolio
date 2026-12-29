import { ArrowRight } from "lucide-react";
import { about, workflow } from "@/data/profile";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { LinkButton } from "@/components/ui/button";

export function AboutPreview() {
  return (
    <Section label="About" title="How I think about building software">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <Reveal>
          <div>
            <p className="font-display text-xl leading-snug text-fg sm:text-2xl">
              {about.lead}
            </p>
            <div className="mt-6 flex flex-col gap-5">
              {about.paragraphs.slice(0, 2).map((paragraph) => (
                <p key={paragraph} className="prose-body text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <LinkButton href="/about" variant="secondary" className="group">
                Read the full story
                <ArrowRight
                  aria-hidden
                  strokeWidth={2}
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </LinkButton>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="card p-6 sm:p-8">
            <p className="label-mono">How I ship a feature</p>
            <ol className="mt-6 flex flex-col gap-6">
              {workflow.map((phase, index) => (
                <li key={phase.phase} className="flex gap-4">
                  <span
                    aria-hidden
                    className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-border-strong bg-bg font-mono text-[0.6875rem] text-muted"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-fg">
                      {phase.phase}
                    </p>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {phase.steps.map((step) => (
                        <li key={step} className="text-sm leading-relaxed text-muted">
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
