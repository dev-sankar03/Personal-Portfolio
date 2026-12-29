"use client";

import { useRef, useState } from "react";
import { AlertTriangle, Clapperboard, Loader2, Play } from "lucide-react";
import type { Project } from "@/types";
import { ProjectVisual } from "@/components/projects/project-visual";

interface VideoPlayerProps {
  video: Project["video"];
  title: string;
  /** Drives the placeholder artwork when there is no video yet. */
  visual: Project["visual"];
}

/**
 * Lazy by design: nothing is requested until the visitor presses play, which
 * keeps a case study's LCP free of video bytes. When a project has no
 * recording yet it renders a finished-looking placeholder instead of a gap.
 */
export function VideoPlayer({ video, title, visual }: VideoPlayerProps) {
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!video) {
    return (
      <figure className="overflow-hidden rounded-[var(--radius-xl2)] border border-border">
        <div className="relative">
          <ProjectVisual variant={visual} />
          <div className="absolute inset-0 grid place-items-center bg-bg/55 backdrop-blur-[2px]">
            <div className="glass flex items-center gap-2.5 rounded-full px-5 py-2.5">
              <Clapperboard
                aria-hidden
                strokeWidth={1.75}
                className="size-4 text-muted"
              />
              <span className="text-sm font-medium text-fg">
                Walkthrough coming soon
              </span>
            </div>
          </div>
        </div>
        <figcaption className="border-t border-border bg-surface px-6 py-4 text-sm text-muted">
          A recorded product walkthrough for {title} isn&apos;t published yet. For
          confidential work, only approved and anonymised recordings will be used.
        </figcaption>
      </figure>
    );
  }

  const start = () => {
    setActive(true);
    setLoading(true);
    setFailed(false);
  };

  return (
    <figure className="overflow-hidden rounded-[var(--radius-xl2)] border border-border">
      <div className="relative aspect-video w-full bg-surface-2">
        {!active ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- poster is a fixed local asset, sized by the aspect box */}
            <img
              src={video.poster}
              alt={`Poster frame for the ${title} walkthrough`}
              className="size-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <button
              type="button"
              onClick={start}
              className="group absolute inset-0 grid place-items-center bg-bg/20 transition-colors hover:bg-bg/10"
              aria-label={`Play the ${title} product walkthrough`}
            >
              <span className="glass grid size-20 place-items-center rounded-full transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
                <Play
                  aria-hidden
                  strokeWidth={1.5}
                  className="size-7 translate-x-0.5 fill-current text-fg"
                />
              </span>
            </button>
          </>
        ) : (
          <>
            <video
              ref={videoRef}
              className="size-full bg-black"
              controls
              autoPlay
              playsInline
              preload="none"
              poster={video.poster}
              onCanPlay={() => setLoading(false)}
              onError={() => {
                setLoading(false);
                setFailed(true);
              }}
            >
              <source src={video.src} type="video/mp4" />
              {video.captionsSrc && (
                <track
                  kind="captions"
                  src={video.captionsSrc}
                  srcLang="en"
                  label="English"
                  default
                />
              )}
              Your browser doesn&apos;t support embedded video. You can
              <a href={video.src} download className="link-underline">
                {" "}
                download the walkthrough instead
              </a>
              .
            </video>

            {loading && !failed && (
              <div
                role="status"
                className="pointer-events-none absolute inset-0 grid place-items-center bg-bg/60"
              >
                <Loader2
                  aria-hidden
                  className="size-6 animate-spin text-brand-text"
                />
                <span className="sr-only">Loading the walkthrough…</span>
              </div>
            )}

            {failed && (
              <div
                role="alert"
                className="absolute inset-0 grid place-items-center bg-surface px-6 text-center"
              >
                <div>
                  <AlertTriangle
                    aria-hidden
                    strokeWidth={1.75}
                    className="mx-auto size-6 text-muted"
                  />
                  <p className="mt-3 text-sm font-medium text-fg">
                    This walkthrough couldn&apos;t be loaded.
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    <a href={video.src} download className="link-underline">
                      Download the file
                    </a>{" "}
                    or try again later.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <figcaption className="border-t border-border bg-surface px-6 py-4">
        <p className="font-display text-sm font-semibold text-fg">
          {title} — product walkthrough
        </p>
        <p className="mt-1 text-sm text-muted">{video.description}</p>
        {video.transcript && (
          <details className="group mt-3">
            <summary className="cursor-pointer text-sm font-medium text-brand-text">
              Read the transcript
            </summary>
            <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-muted">
              {video.transcript}
            </p>
          </details>
        )}
      </figcaption>
    </figure>
  );
}
