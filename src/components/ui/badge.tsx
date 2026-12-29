import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  tone?: "neutral" | "brand" | "accent";
  className?: string;
}

const tones = {
  neutral: "border-border bg-surface text-muted",
  brand: "border-transparent bg-brand-soft text-brand-text",
  accent: "border-transparent bg-accent-soft text-accent",
} as const;

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.04em] uppercase",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
