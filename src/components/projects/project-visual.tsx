import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Redrawn, abstract visuals built from theme tokens. No photographs and no
 * company UI — each one shows the shape of the problem instead.
 */
export function ProjectVisual({
  variant,
  className,
}: {
  variant: Project["visual"];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate aspect-16/10 w-full overflow-hidden bg-surface",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <svg
        viewBox="0 0 320 200"
        className="relative size-full"
        role="img"
        aria-label={labels[variant]}
        preserveAspectRatio="xMidYMid meet"
      >
        {visuals[variant]}
      </svg>
    </div>
  );
}

const labels: Record<Project["visual"], string> = {
  heap: "Diagram: heap usage climbing to a ceiling and crashing, against a flat line after the fix.",
  layers:
    "Diagram: four filtering layers reducing a flood of requests to a small number of upstream calls.",
  dashboard: "Diagram: an operations dashboard with metric columns and a trend line.",
  assistant:
    "Diagram: a chat request flowing through validation and grounding into a streamed answer.",
};

const visuals: Record<Project["visual"], React.ReactNode> = {
  heap: (
    <>
      {/* Pod memory ceiling */}
      <line
        x1="24"
        y1="40"
        x2="296"
        y2="40"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="4 5"
      />
      <text x="24" y="32" fill="var(--muted)" fontSize="9" fontFamily="monospace">
        HEAP CEILING
      </text>
      {/* Before: climbs and dies */}
      <path
        d="M24 164 C 70 160, 104 140, 132 104 S 168 56, 182 41"
        fill="none"
        stroke="var(--brand)"
        strokeWidth="2.25"
        strokeLinecap="round"
        opacity="0.9"
      />
      <g stroke="var(--brand)" strokeWidth="2" strokeLinecap="round">
        <line x1="176" y1="35" x2="190" y2="49" />
        <line x1="190" y1="35" x2="176" y2="49" />
      </g>
      {/* After: flat */}
      <path
        d="M24 164 C 80 161, 150 158, 296 157"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <circle cx="296" cy="157" r="3" fill="var(--accent)" />
      <text x="206" y="150" fill="var(--muted)" fontSize="9" fontFamily="monospace">
        ~101 MiB, FLAT
      </text>
      {/* Axes */}
      <line x1="24" y1="176" x2="296" y2="176" stroke="var(--border-strong)" strokeWidth="1" />
      <line x1="24" y1="24" x2="24" y2="176" stroke="var(--border-strong)" strokeWidth="1" />
    </>
  ),
  layers: (
    <>
      {[0, 1, 2, 3].map((index) => {
        const width = 232 - index * 44;
        const y = 36 + index * 34;
        return (
          <g key={index}>
            <rect
              x={(320 - width) / 2}
              y={y}
              width={width}
              height="22"
              rx="11"
              fill={index === 3 ? "var(--accent-soft)" : "var(--surface-2)"}
              stroke={index === 3 ? "var(--accent)" : "var(--border-strong)"}
              strokeWidth="1"
            />
            <text
              x="160"
              y={y + 15}
              textAnchor="middle"
              fill={index === 3 ? "var(--accent)" : "var(--muted)"}
              fontSize="9"
              fontFamily="monospace"
            >
              {["REJECT", "DEDUPE", "BOUND", "ABSORB"][index]}
            </text>
          </g>
        );
      })}
      {[0, 1, 2, 3, 4, 5, 6].map((index) => (
        <circle
          key={index}
          cx={46 + index * 38}
          cy="22"
          r="3"
          fill="var(--brand)"
          opacity={0.25 + index * 0.1}
        />
      ))}
      <path
        d="M160 170 L160 182"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="160" cy="186" r="3.5" fill="var(--accent)" />
    </>
  ),
  dashboard: (
    <>
      <rect
        x="24"
        y="26"
        width="272"
        height="148"
        rx="10"
        fill="var(--bg)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            x={38 + index * 86}
            y={40}
            width="72"
            height="34"
            rx="6"
            fill="var(--surface-2)"
          />
          <rect
            x={46 + index * 86}
            y={48}
            width={index === 0 ? 40 : index === 1 ? 28 : 34}
            height="5"
            rx="2.5"
            fill="var(--brand)"
            opacity={0.75}
          />
          <rect
            x={46 + index * 86}
            y={59}
            width="20"
            height="4"
            rx="2"
            fill="var(--muted)"
            opacity="0.5"
          />
        </g>
      ))}
      {[52, 32, 68, 44, 76, 38, 60].map((height, index) => (
        <rect
          key={index}
          x={40 + index * 36}
          y={158 - height}
          width="18"
          height={height}
          rx="3"
          fill="var(--brand)"
          opacity={0.3 + (index % 3) * 0.2}
        />
      ))}
      <path
        d="M49 112 L85 124 L121 98 L157 110 L193 88 L229 104 L265 92"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  assistant: (
    <>
      <rect
        x="30"
        y="34"
        width="128"
        height="30"
        rx="15"
        fill="var(--surface-2)"
        stroke="var(--border-strong)"
      />
      <text x="46" y="53" fill="var(--muted)" fontSize="9" fontFamily="monospace">
        ASK A QUESTION
      </text>
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            x="174"
            y={38 + index * 20}
            width={index === 1 ? 110 : index === 2 ? 68 : 92}
            height="9"
            rx="4.5"
            fill="var(--brand)"
            opacity={0.9 - index * 0.22}
          />
        </g>
      ))}
      <line
        x1="160"
        y1="92"
        x2="160"
        y2="110"
        stroke="var(--border-strong)"
        strokeDasharray="3 4"
      />
      {["VALIDATE", "RATE LIMIT", "GROUND", "STREAM"].map((label, index) => (
        <g key={label}>
          <rect
            x={24 + index * 70}
            y="118"
            width="62"
            height="26"
            rx="8"
            fill={index === 3 ? "var(--accent-soft)" : "var(--bg)"}
            stroke={index === 3 ? "var(--accent)" : "var(--border-strong)"}
          />
          <text
            x={55 + index * 70}
            y="134"
            textAnchor="middle"
            fill={index === 3 ? "var(--accent)" : "var(--muted)"}
            fontSize="7.5"
            fontFamily="monospace"
          >
            {label}
          </text>
          {index < 3 && (
            <path
              d={`M${86 + index * 70} 131 L${94 + index * 70} 131`}
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          )}
        </g>
      ))}
      <text x="24" y="168" fill="var(--muted)" fontSize="8" fontFamily="monospace">
        GROUNDED IN VERIFIED PORTFOLIO DATA
      </text>
    </>
  ),
};
