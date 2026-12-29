import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { contactCta, profile } from "@/data/profile";
import { ContactForm } from "@/components/sections/contact-form";
import { GridBackdrop } from "@/components/ui/grid-backdrop";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} — ${profile.title} in ${profile.location}. Open to full-time roles and selective freelance work.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    note: "Fastest route — I read everything.",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "Sankaranarayanan TN",
    href: profile.linkedin,
    icon: LinkedinIcon,
    note: "Best for recruiters and referrals.",
    external: true,
  },
  {
    label: "GitHub",
    value: "dev-sankar03",
    href: profile.github,
    icon: GithubIcon,
    note: "Code, side projects and experiments.",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40">
        <GridBackdrop />
        <div className="relative mx-auto w-full max-w-5xl px-6">
          <p className="label-mono">Contact</p>
          <h1 className="mt-4 max-w-2xl text-[length:var(--text-section)]">
            {contactCta.headline}
          </h1>
          <p className="prose-body mt-6 max-w-2xl text-pretty">{contactCta.body}</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 pb-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div>
            <h2 className="sr-only">Contact form</h2>
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-8">
            <div className="card p-6 sm:p-7">
              <h2 className="font-display text-base font-semibold text-fg">
                Direct channels
              </h2>
              <ul className="mt-5 flex flex-col gap-5">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {})}
                      className="group flex gap-3"
                    >
                      <channel.icon
                        aria-hidden
                        strokeWidth={1.75}
                        className="mt-0.5 size-4 shrink-0 text-muted transition-colors group-hover:text-brand-text"
                      />
                      <span>
                        <span className="label-mono block">{channel.label}</span>
                        <span className="mt-1 block text-[0.9375rem] text-fg transition-colors group-hover:text-brand-text">
                          {channel.value}
                        </span>
                        <span className="mt-0.5 block text-sm text-muted">
                          {channel.note}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius-xl2)] border border-border p-6 sm:p-7">
              <h2 className="label-mono">Freelance & collaboration</h2>
              <p className="mt-3 text-pretty text-[0.9375rem] leading-relaxed text-fg-soft">
                {contactCta.freelance}
              </p>
              <p className="mt-5 flex items-start gap-2 text-sm text-muted">
                <MapPin
                  aria-hidden
                  strokeWidth={1.75}
                  className="mt-0.5 size-4 shrink-0"
                />
                {profile.location} · open to {profile.openTo.join(", ")} ·{" "}
                {profile.noticePeriod} notice
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
