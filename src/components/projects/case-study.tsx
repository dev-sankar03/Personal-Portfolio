import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Lock } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import type { Project } from "@/types";
import { categoryLabels, getProjectNeighbours } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { GridBackdrop } from "@/components/ui/grid-backdrop";
import { VideoPlayer } from "@/components/video/video-player";

/** Each block returns null when its data is absent, so partial projects render cleanly. */
function Block({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="border-t border-border py-12 sm:py-16">
        <p className="label-mono">{label}</p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-fg sm:text-3xl">
          {title}
        </h2>
        <div className="mt-6">{children}</div>
      </section>
    </Reveal>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex max-w-3xl flex-col gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-6 text-pretty leading-relaxed text-fg-soft"
        >
          <span
            aria-hidden
            className="absolute top-[0.6875rem] left-0 size-1.5 rounded-full bg-brand"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const { previous, next } = getProjectNeighbours(project.slug);

  return (
    <article>
      <header className="relative isolate overflow-hidden pt-32 pb-12 sm:pt-40">
        <GridBackdrop />
        <div className="relative mx-auto w-full max-w-4xl px-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft aria-hidden strokeWidth={1.75} className="size-4" />
            All work
          </Link>

          <div className="mt-8 flex flex-wrap gap-2">
            <Badge tone={project.category === "ai" ? "accent" : "brand"}>
              {categoryLabels[project.category]}
            </Badge>
            <Badge>{project.kind}</Badge>
            <Badge>{project.year}</Badge>
          </div>

          <h1 className="mt-6 text-[length:var(--text-section)]">{project.title}</h1>
          <p className="prose-body mt-6 max-w-2xl text-pretty text-lg">
            {project.summary}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-3">
            {project.context && (
              <div>
                <dt className="label-mono">Context</dt>
                <dd className="mt-2 text-[0.9375rem] text-fg">{project.context}</dd>
              </div>
            )}
            {project.role && (
              <div>
                <dt className="label-mono">My role</dt>
                <dd className="mt-2 text-[0.9375rem] text-fg">{project.role}</dd>
              </div>
            )}
            {project.team && (
              <div>
                <dt className="label-mono">Team</dt>
                <dd className="mt-2 text-[0.9375rem] text-fg">{project.team}</dd>
              </div>
            )}
          </dl>

          <div className="mt-8">
            <p className="label-mono mb-3">Technology</p>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-fg-soft"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {(project.github || project.liveUrl) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-text"
                >
                  <GithubIcon className="size-4" />
                  Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand-text"
                >
                  <ExternalLink aria-hidden strokeWidth={1.75} className="size-4" />
                  Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto w-full max-w-4xl px-6">
        <Reveal>
          <VideoPlayer
            video={project.video}
            title={project.title}
            visual={project.visual}
          />
        </Reveal>

        {project.problem && (
          <Block label="Overview" title="The problem">
            <p className="prose-body max-w-3xl text-pretty">{project.problem}</p>
          </Block>
        )}

        {project.objectives?.length ? (
          <Block label="Objectives" title="What had to be true">
            <Bullets items={project.objectives} />
          </Block>
        ) : null}

        {project.architecture?.length ? (
          <Block label="Architecture" title="How it fits together">
            <ol className="relative max-w-3xl">
              <span
                aria-hidden
                className="absolute top-3 bottom-3 left-[13px] w-px bg-border"
              />
              {project.architecture.map((stage, index) => (
                <li key={stage.label} className="relative flex gap-5 pb-7 last:pb-0">
                  <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full border border-border-strong bg-bg font-mono text-[0.6875rem] text-muted">
                    {index + 1}
                  </span>
                  <div className="pt-0.5">
                    <p className="font-display text-base font-semibold text-fg">
                      {stage.label}
                    </p>
                    <p className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-muted">
                      {stage.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>
        ) : null}

        {project.implementation?.length ? (
          <Block label="Implementation" title="What I built">
            <div className="grid gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-border bg-border sm:grid-cols-2">
              {project.implementation.map((item) => (
                <div key={item.title} className="bg-bg p-6">
                  <h3 className="font-display text-base font-semibold text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Block>
        ) : null}

        {project.challenges?.length ? (
          <Block label="Engineering challenges" title="Where it got difficult">
            <div className="flex max-w-3xl flex-col gap-8">
              {project.challenges.map((item) => (
                <div key={item.title} className="border-l-2 border-brand pl-5">
                  <h3 className="font-display text-base font-semibold text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-pretty leading-relaxed text-fg-soft">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Block>
        ) : null}

        {project.outcomes?.length ? (
          <Block label="Outcomes" title="What came out of it">
            <Bullets items={project.outcomes} />
          </Block>
        ) : null}

        {project.screenshots?.length ? (
          <Block label="Screens" title="Application screenshots">
            <div className="grid gap-5 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                /* eslint-disable-next-line @next/next/no-img-element -- local, fixed-size case-study assets */
                <img
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  className="w-full rounded-xl border border-border"
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </Block>
        ) : null}

        {project.confidentialityNote && (
          <Reveal>
            <aside className="mt-12 flex gap-3 rounded-xl border border-border bg-surface p-5">
              <Lock
                aria-hidden
                strokeWidth={1.75}
                className="mt-0.5 size-4 shrink-0 text-muted"
              />
              <p className="text-sm leading-relaxed text-muted">
                {project.confidentialityNote}
              </p>
            </aside>
          </Reveal>
        )}

        <nav
          aria-label="More case studies"
          className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-border bg-border sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/work/${previous.slug}`}
              className="group bg-bg p-6 transition-colors hover:bg-surface"
            >
              <span className="label-mono inline-flex items-center gap-1.5">
                <ArrowLeft aria-hidden strokeWidth={1.75} className="size-3.5" />
                Previous
              </span>
              <p className="mt-2 font-display text-base font-semibold text-fg group-hover:text-brand-text">
                {previous.title}
              </p>
            </Link>
          ) : (
            <span className="bg-bg p-6" />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="group bg-bg p-6 text-right transition-colors hover:bg-surface"
            >
              <span className="label-mono inline-flex items-center gap-1.5">
                Next
                <ArrowRight aria-hidden strokeWidth={1.75} className="size-3.5" />
              </span>
              <p className="mt-2 font-display text-base font-semibold text-fg group-hover:text-brand-text">
                {next.title}
              </p>
            </Link>
          ) : (
            <span className="bg-bg p-6" />
          )}
        </nav>
        <div className="pb-20" />
      </div>
    </article>
  );
}
