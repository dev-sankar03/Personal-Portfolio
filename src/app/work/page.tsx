import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { GridBackdrop } from "@/components/ui/grid-backdrop";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies in production reliability, legacy modernization, full-stack product work and AI engineering — with the problem, architecture, challenges and outcomes for each.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-32 pb-12 sm:pt-40">
        <GridBackdrop />
        <div className="relative mx-auto w-full max-w-6xl px-6">
          <p className="label-mono">Work</p>
          <h1 className="mt-4 max-w-3xl text-[length:var(--text-section)]">
            Case studies, not screenshots.
          </h1>
          <p className="prose-body mt-6 max-w-2xl text-pretty">
            Each write-up covers the business problem, the architecture, the parts
            that were genuinely hard, and what actually came out of it. Professional
            work is described at an architectural level — no internal screenshots,
            URLs or configuration.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-24">
        <ProjectGallery projects={projects} />
      </section>
    </>
  );
}
