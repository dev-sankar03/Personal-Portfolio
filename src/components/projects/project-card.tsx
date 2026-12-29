import Link from "next/link";
import { ArrowUpRight, CirclePlay, Clapperboard } from "lucide-react";
import type { Project } from "@/types";
import { categoryLabels } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { ProjectVisual } from "./project-visual";

export function ProjectCard({ project }: { project: Project }) {
  const hasVideo = Boolean(project.video);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-xl2)] border border-border bg-bg transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_18px_40px_-28px_rgb(var(--shadow-color)/0.35)]">
      <div className="relative overflow-hidden border-b border-border">
        <ProjectVisual
          variant={project.visual}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge tone={project.category === "ai" ? "accent" : "brand"}>
            {categoryLabels[project.category]}
          </Badge>
          <Badge>{project.kind}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-lg font-semibold text-fg">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
              {project.title}
            </Link>
          </h3>
          <span className="shrink-0 font-mono text-xs text-muted">{project.year}</span>
        </div>

        <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-muted">
          {project.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[0.6875rem] text-muted"
            >
              {tech}
            </li>
          ))}
          {project.stack.length > 4 && (
            <li className="rounded-md px-2 py-0.5 font-mono text-[0.6875rem] text-muted">
              +{project.stack.length - 4} more
            </li>
          )}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            {hasVideo ? (
              <>
                <CirclePlay aria-hidden strokeWidth={1.75} className="size-4 text-brand-text" />
                Video walkthrough
              </>
            ) : (
              <>
                <Clapperboard aria-hidden strokeWidth={1.75} className="size-4" />
                Walkthrough coming soon
              </>
            )}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-text">
            View details
            <ArrowUpRight
              aria-hidden
              strokeWidth={2}
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
