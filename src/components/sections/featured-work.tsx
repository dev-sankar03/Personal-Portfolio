import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { LinkButton } from "@/components/ui/button";
import { ProjectGallery } from "@/components/projects/project-gallery";

export function FeaturedWork() {
  return (
    <Section
      id="work"
      label="Selected work"
      title="Projects worth asking me about"
      description="Two production case studies from Xome, one deployed side project, and the assistant running on this page. Each one has a write-up covering the problem, the architecture, what went wrong and what came out of it."
    >
      <ProjectGallery projects={featuredProjects} />

      <Reveal>
        <div className="mt-10">
          <LinkButton href="/work" variant="secondary" className="group">
            See all case studies
            <ArrowRight
              aria-hidden
              strokeWidth={2}
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </LinkButton>
        </div>
      </Reveal>
    </Section>
  );
}
