import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionProps {
  id?: string;
  label?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Visually hide the heading when the section is introduced by its content. */
  headingLevel?: "h2" | "h3";
  bleed?: boolean;
}

export function Section({
  id,
  label,
  title,
  description,
  children,
  className,
  headingLevel = "h2",
  bleed = false,
}: SectionProps) {
  const Heading = headingLevel;

  return (
    <section
      id={id}
      className={cn("scroll-mt-28 border-t border-border py-20 sm:py-28", className)}
    >
      <div className={cn(!bleed && "mx-auto w-full max-w-6xl px-6")}>
        {(label || title || description) && (
          <Reveal>
            <div className="max-w-2xl">
              {label && <p className="label-mono mb-4">{label}</p>}
              {title && (
                <Heading className="text-[length:var(--text-section)]">{title}</Heading>
              )}
              {description && (
                <p className="prose-body mt-5 text-pretty">{description}</p>
              )}
            </div>
          </Reveal>
        )}
        <div className={cn((label || title || description) && "mt-12 sm:mt-16")}>
          {children}
        </div>
      </div>
    </section>
  );
}
