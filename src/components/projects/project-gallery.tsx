"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Project, ProjectCategory } from "@/types";
import { projectFilters } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

type Filter = ProjectCategory | "all";

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const available = useMemo(() => {
    const present = new Set(projects.map((project) => project.category));
    return projectFilters.filter(
      (option) => option.id === "all" || present.has(option.id as ProjectCategory),
    );
  }, [projects]);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter, projects],
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-1.5"
      >
        {available.map((option) => {
          const selected = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(option.id)}
              className={cn(
                "relative min-h-9 rounded-full px-4 text-sm transition-colors",
                selected ? "text-bg" : "text-muted hover:bg-surface hover:text-fg",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="project-filter-pill"
                  className="absolute inset-0 rounded-full bg-fg"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-10">{option.label}</span>
            </button>
          );
        })}
        <p aria-live="polite" className="ml-auto font-mono text-xs text-muted">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
      </div>

      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
