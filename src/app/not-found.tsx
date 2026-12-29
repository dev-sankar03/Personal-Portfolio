import Link from "next/link";
import { LinkButton } from "@/components/ui/button";
import { GridBackdrop } from "@/components/ui/grid-backdrop";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[70vh] place-items-center overflow-hidden px-6 py-32">
      <GridBackdrop />
      <div className="relative max-w-md text-center">
        <p className="label-mono">Error 404</p>
        <h1 className="mt-4 text-[length:var(--text-section)]">
          This page doesn&apos;t exist.
        </h1>
        <p className="prose-body mt-5">
          Fitting, given that my favourite case study is about what happens when a
          site renders too many 404s.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton href="/">Back home</LinkButton>
          <LinkButton href="/work" variant="secondary">
            See the work
          </LinkButton>
        </div>
        <p className="mt-6 text-sm text-muted">
          Or read{" "}
          <Link
            href="/work/production-reliability-at-scale"
            className="link-underline text-brand-text"
          >
            the reliability case study
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
