import Image from "next/image";
import { MapPin } from "lucide-react";
import { profile } from "@/data/profile";

/**
 * A layered, 3D portrait. Back to front: a solid colour block with a dot
 * texture, a soft light behind the head, the cut-out figure breaking out of
 * the top edge, and two glass chips. The shadow is kept light so it lifts the
 * figure without smudging its outline. Falls back to initials without a photo.
 */
export function HeroPortrait() {
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative mx-auto aspect-4/5 w-[min(20rem,84vw)] lg:mr-0 lg:ml-auto lg:w-full lg:max-w-[23rem]">
      <div
        aria-hidden
        className="absolute inset-x-0 top-[30%] bottom-0 overflow-hidden rounded-[1.75rem] shadow-[0_40px_60px_-34px_rgb(var(--shadow-color)/0.75)]"
        style={{
          background:
            "linear-gradient(145deg, var(--stage-from), var(--stage-to))",
        }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgb(255 255 255 / 0.55) 1px, transparent 1.5px)",
            backgroundSize: "16px 16px",
            maskImage: "linear-gradient(to bottom, #000, transparent 75%)",
          }}
        />
      </div>

      <div
        aria-hidden
        className="absolute inset-x-[10%] top-[18%] aspect-square rounded-full opacity-60 blur-2xl dark:opacity-30"
        style={{
          background: "radial-gradient(circle, rgb(255 255 255 / 0.75), transparent 68%)",
        }}
      />

      {profile.photoUrl ? (
        <Image
          src={profile.photoUrl}
          alt={profile.photoAlt}
          fill
          priority
          quality={90}
          sizes="(min-width: 1024px) 23rem, 20rem"
          className="rounded-b-[1.75rem] object-contain object-bottom drop-shadow-[0_6px_12px_rgb(0_0_0/0.18)]"
        />
      ) : (
        <div className="absolute inset-x-0 top-[30%] bottom-0 grid place-items-center">
          <span aria-hidden className="font-display text-6xl font-semibold text-white/85">
            {initials}
          </span>
          <span className="sr-only">
            A photograph of {profile.name} has not been added yet.
          </span>
        </div>
      )}

      <div className="glass glass-dense absolute top-[44%] -left-2 flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-3 text-xs font-medium text-fg sm:-left-5">
        <span aria-hidden className="relative flex size-2 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-accent" />
        </span>
        {profile.availability}
      </div>

      <div className="glass glass-dense absolute -right-2 bottom-8 flex items-center gap-1.5 rounded-full py-1.5 pr-3.5 pl-3 text-xs font-medium text-fg sm:-right-4">
        <MapPin aria-hidden strokeWidth={2} className="size-3.5 text-brand-text" />
        Coimbatore, India
      </div>
    </div>
  );
}
