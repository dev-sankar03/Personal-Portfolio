import { cn } from "@/lib/utils";

/**
 * The site's standing visual identity in place of a photograph: an
 * engineering grid that fades out, plus one soft brand glow. Pure CSS, no
 * images, and it follows the theme tokens.
 */
export function GridBackdrop({
  className,
  glow = true,
}: {
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="absolute inset-0 opacity-[0.55] dark:opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 75%)",
        }}
      />
      {glow && (
        <>
          <div
            className="absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full opacity-[0.18] blur-3xl dark:opacity-25"
            style={{ background: "radial-gradient(circle, var(--brand), transparent 65%)" }}
          />
          <div
            className="absolute -top-24 right-[12%] size-[22rem] rounded-full opacity-0 blur-3xl dark:opacity-20"
            style={{ background: "radial-gradient(circle, var(--accent), transparent 65%)" }}
          />
        </>
      )}
    </div>
  );
}
