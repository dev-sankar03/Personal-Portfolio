import Link from "next/link";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { navLinks } from "./nav-links";

/**
 * Cache Components rejects reading the clock during a prerender, so the year
 * is captured in a cached function and refreshed with the deployment.
 */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
];

export async function Footer() {
  const year = await currentYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-border">
      {/* A faint continuation of the hero grid, so the page closes the way it opened. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50 dark:opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 80% at 50% 100%, black 10%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 80% at 50% 100%, black 10%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
          <div className="max-w-sm">
            <p className="font-display text-xl font-semibold tracking-tight text-fg">
              {profile.name}
              <span className="text-brand-text">.</span>
            </p>
            <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-muted">
              {profile.title} building production systems across .NET, React
              and Next.js.
            </p>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg-soft">
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              {profile.availability}
            </p>

            <p className="mt-5 flex items-start gap-2 text-sm text-muted">
              <MapPin
                aria-hidden
                strokeWidth={1.75}
                className="mt-0.5 size-4 shrink-0"
              />
              {profile.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="label-mono mb-5">Pages</h2>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[0.9375rem] text-muted transition-colors hover:text-fg"
                  >
                    <span
                      aria-hidden
                      className="h-px w-0 bg-brand-text transition-all duration-300 group-hover:w-4"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label-mono mb-5">Get in touch</h2>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2.5 text-[0.9375rem] text-fg transition-colors hover:text-brand-text"
            >
              <Mail
                aria-hidden
                strokeWidth={1.75}
                className="size-4 text-muted transition-colors group-hover:text-brand-text"
              />
              <span className="break-all">{profile.email}</span>
            </a>

            <ul className="mt-6 flex gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    title={label}
                    className="grid size-11 place-items-center rounded-full border border-border text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand-text"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm text-muted">
              Open to {profile.openTo.join(", ")} · {profile.noticePeriod} notice
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {year} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="font-mono text-xs text-muted">
              Next.js · TypeScript · Tailwind CSS
            </p>
            <a
              href="#main"
              className="inline-flex min-h-11 items-center gap-1.5 text-xs text-muted transition-colors hover:text-fg"
            >
              Back to top
              <ArrowUp aria-hidden strokeWidth={2} className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
