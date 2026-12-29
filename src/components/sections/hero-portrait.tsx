import Image from "next/image";
import { MapPin } from "lucide-react";
import { hero, profile } from "@/data/profile";

/**
 * A layered, 3D portrait. Back to front: a solid colour block, oversized
 * lettering on it, the cut-out figure breaking out of its top edge, and two
 * glass chips. The figure's drop shadow follows its alpha, which is what
 * lifts it off the block. Falls back to initials when no photo is set.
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
        className="absolute inset-x-0 top-[36%] bottom-0 overflow-hidden rounded-[1.75rem] shadow-[0_40px_60px_-34px_rgb(var(--shadow-color)/0.75)]"
        style={{
          background:
            "linear-gradient(145deg, var(--stage-from), var(--stage-to))",
        }}
      >
        <p className="absolute top-3 left-4 font-display text-[5.25rem] leading-[0.88] font-semibold tracking-tighter text-white/[0.16] uppercase select-none">
          {hero.watermark.map((word) => (
            <span key={word} className="block">
              {word}
            </span>
          ))}
        </p>
      </div>

      {profile.photoUrl ? (
        <Image
          src={profile.photoUrl}
          alt={profile.photoAlt}
          fill
          priority
          sizes="(min-width: 1024px) 23rem, 20rem"
          className="rounded-b-[1.75rem] object-contain object-bottom drop-shadow-[-14px_8px_22px_rgb(0_0_0/0.45)]"
        />
      ) : (
        <div className="absolute inset-x-0 top-[36%] bottom-0 grid place-items-center">
          <span aria-hidden className="font-display text-6xl font-semibold text-white/85">
            {initials}
          </span>
          <span className="sr-only">
            A photograph of {profile.name} has not been added yet.
          </span>
        </div>
      )}

      <div className="glass glass-dense absolute top-[30%] -left-2 flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-3 text-xs font-medium text-fg sm:-left-5">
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
