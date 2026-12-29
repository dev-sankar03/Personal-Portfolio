import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <Section
      label="Experience"
      title={`${profile.tenure.charAt(0).toUpperCase()}${profile.tenure.slice(1)}`}
      description={`Campus recruitment into a bridge course, then intern, trainee and ${profile.currentRole} — all at ${profile.company}, ${profile.companyBlurb}.`}
    >
      <ol className="relative">
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[5px] w-px bg-border sm:left-[calc(11rem+5px)]"
        />
        {experience.map((entry, index) => (
          <li key={entry.period}>
            <Reveal delay={index * 0.04}>
              <div className="relative flex flex-col gap-x-10 pb-12 pl-8 sm:flex-row sm:pl-0">
                <div className="sm:w-44 sm:shrink-0 sm:text-right">
                  <p className="font-mono text-xs tracking-[0.04em] text-muted uppercase">
                    {entry.period}
                  </p>
                </div>

                <span
                  aria-hidden
                  className={
                    entry.current
                      ? "absolute top-1.5 left-0 size-[11px] rounded-full bg-accent ring-4 ring-bg sm:left-44"
                      : "absolute top-1.5 left-0 size-[11px] rounded-full border border-border-strong bg-surface-2 sm:left-44"
                  }
                />

                <div className="mt-3 flex-1 sm:mt-0 sm:pl-10">
                  <h3 className="font-display text-lg font-semibold text-fg">
                    {entry.role}
                    {entry.company && (
                      <span className="text-muted"> · {entry.company}</span>
                    )}
                    {entry.current && (
                      <span className="ml-2 align-middle font-mono text-[0.625rem] tracking-[0.06em] text-accent uppercase">
                        Current
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 text-pretty text-[0.9375rem] text-muted">
                    {entry.summary}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="relative pl-5 text-pretty text-[0.9375rem] leading-relaxed text-fg-soft"
                      >
                        <span
                          aria-hidden
                          className="absolute top-[0.6875rem] left-0 size-1.5 rounded-full bg-border-strong"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
