"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * Liquid-glass toggle. Both icons are always in the markup and CSS keyed on
 * `.dark` decides which one is visible, so the server and client render the
 * same tree — no hydration mismatch and no theme flash.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark theme"
      title="Switch between light and dark theme"
      className="glass group relative grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <span className="pointer-events-none absolute inset-0 grid place-items-center">
        <Sun
          aria-hidden
          strokeWidth={1.75}
          className="size-[1.125rem] rotate-0 scale-100 text-fg opacity-100 transition-all duration-300 ease-out dark:-rotate-90 dark:scale-50 dark:opacity-0"
        />
      </span>
      <span className="pointer-events-none absolute inset-0 grid place-items-center">
        <Moon
          aria-hidden
          strokeWidth={1.75}
          className="size-[1.125rem] rotate-90 scale-50 text-accent opacity-0 transition-all duration-300 ease-out dark:rotate-0 dark:scale-100 dark:opacity-100"
        />
      </span>
      <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%)]" />
    </button>
  );
}
