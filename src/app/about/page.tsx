import type { Metadata } from "next";
import { GraduationCap, MapPin } from "lucide-react";
import { about, profile } from "@/data/profile";
import { Experience } from "@/components/sections/experience";
import { Recognition } from "@/components/sections/recognition";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { GridBackdrop } from "@/components/ui/grid-backdrop";
import { workflow } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `${about.lead} ${profile.tenure} across full-stack .NET and React work at ${profile.company}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
        <GridBackdrop />
        <div className="relative mx-auto w-full max-w-4xl px-6">
          <p className="label-mono">About</p>
          <h1 className="mt-4 text-[length:var(--text-section)]">
            {profile.name}
          </h1>
          <p className="mt-4 font-mono text-sm text-brand-text">
            {profile.title} · {profile.currentRole} at {profile.company}
          </p>

          <p className="mt-10 font-display text-xl leading-snug text-fg sm:text-2xl">
            {about.lead}
          </p>

          <div className="mt-8 flex max-w-2xl flex-col gap-6">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="prose-body text-pretty">
                {paragraph}
              </p>
            ))}
            <p className="prose-body text-pretty">{about.lookingFor}</p>
          </div>

          <dl className="mt-12 grid gap-8 border-t border-border pt-10 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin
                aria-hidden
                strokeWidth={1.75}
                className="mt-1 size-4 shrink-0 text-muted"
              />
              <div>
                <dt className="label-mono">Location</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-fg">
                  {profile.location}
                </dd>
                <dd className="mt-1 text-sm text-muted">
                  Open to {profile.openTo.join(", ")} · {profile.availability} ·{" "}
                  {profile.noticePeriod} notice
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <GraduationCap
                aria-hidden
                strokeWidth={1.75}
                className="mt-1 size-4 shrink-0 text-muted"
              />
              <div>
                <dt className="label-mono">Education</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-fg">
                  {profile.education.degree}
                </dd>
                <dd className="mt-1 text-sm text-muted">
                  {profile.education.college} · {profile.education.year}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </section>

      <Experience />

      <Recognition />

      <Section
        label="Process"
        title="How I ship a feature"
        description="The same sequence every time, because the expensive mistakes happen before the first line of code and after the last one."
      >
        <ol className="grid gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((phase, index) => (
            <li key={phase.phase} className="bg-bg p-6">
              <Reveal delay={index * 0.04}>
                <p className="font-mono text-xs text-muted">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-base font-semibold text-fg">
                  {phase.phase}
                </h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {phase.steps.map((step) => (
                    <li key={step} className="text-sm leading-relaxed text-muted">
                      {step}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
