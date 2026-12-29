import { skillGroups, skillLegend } from "@/data/skills";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Capabilities() {
  return (
    <Section
      id="expertise"
      label="Expertise"
      title="Engineering capabilities"
      description="What I build with, grouped by where it sits in a system. Items marked with a dot are personal or learning projects rather than production experience — the distinction matters in an interview, so it's on the page."
    >
      <div className="grid gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} delay={index * 0.04} className="bg-bg">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <h3 className="font-display text-base font-semibold text-fg">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {group.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[0.8125rem]",
                        item.context === "production"
                          ? "border-border bg-surface text-fg-soft"
                          : "border-dashed border-border-strong bg-transparent text-muted",
                      )}
                    >
                      {item.context === "personal" && (
                        <span
                          aria-hidden
                          className="size-1.5 shrink-0 rounded-full bg-accent"
                        />
                      )}
                      {item.name}
                      <span className="sr-only">
                        {" "}
                        — {skillLegend[item.context]}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="size-2 rounded-sm border border-border bg-surface" />
            {skillLegend.production}
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {skillLegend.personal}
          </span>
        </p>
      </Reveal>
    </Section>
  );
}
