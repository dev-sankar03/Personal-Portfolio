import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { contactCta, profile } from "@/data/profile";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { LinkButton } from "@/components/ui/button";

export function ContactCta() {
  return (
    <Section id="contact-cta" className="relative isolate overflow-hidden">
      <Reveal>
        <div className="max-w-3xl">
          <p className="label-mono">Contact</p>
          <h2 className="mt-4 text-[length:var(--text-section)]">
            {contactCta.headline}
          </h2>
          <p className="prose-body mt-6 text-pretty">{contactCta.body}</p>
          <p className="mt-3 text-pretty text-[0.9375rem] text-muted">
            {contactCta.freelance}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <LinkButton href="/contact" size="lg" className="group">
              Start a conversation
              <ArrowRight
                aria-hidden
                strokeWidth={2}
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </LinkButton>
            <LinkButton
              href={`mailto:${profile.email}`}
              variant="secondary"
              size="lg"
              external
            >
              <Mail aria-hidden strokeWidth={2} className="size-4" />
              {profile.email}
            </LinkButton>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
