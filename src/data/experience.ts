import type { Appreciation, Award, ExperienceEntry } from "@/types";

/** Growth timeline at Xome. Source: Career Content Master §5.2. */
export const experience: ExperienceEntry[] = [
  {
    period: "Jan 2025 — Present",
    role: "Software Developer I",
    company: "Xome",
    current: true,
    summary:
      "Full-stack work on the auction and real estate platform, plus the modernization and reliability effort that followed it.",
    highlights: [
      "Build features across live bidding (SignalR, WebSockets), property search on Elasticsearch, listing management, buyer dashboard and seller portal",
      "Develop ASP.NET Core APIs and background worker services driven by RabbitMQ message queues",
      "Build and maintain the APIs behind the Xome mobile app — search, bidding, authentication and KYC",
      "Write and tune SQL Server queries and stored procedures; manage Memcached for application-level caching",
      "Led the root cause analysis and the twenty-one-fix remediation for the heap exhaustion that crash-looped every pod after the production cutover",
      "Remediate security findings from Trivy, Veracode and Fortify scans, including dependency CVEs and key rotation",
      "Review code, mentor interns, and coordinate with QA and the Apollo auction-management team on release readiness",
    ],
  },
  {
    period: "Jul 2024 — Dec 2024",
    role: "Software Developer Trainee",
    company: "Xome",
    summary:
      "Delivered the Portfolio+ vendor replacement and joined the core auction platform team.",
    highlights: [
      "Rebuilt Portfolio+, a ~30-page lender dashboard previously maintained by an outside vendor, in three months",
      "Designed and built the Foreclosure Sale page end to end with no designer available — real-time courthouse auction status over WebSockets",
      "Built the Home Value paid report feature with a senior developer: valuation APIs, payment integration, PDF generation and asynchronous email via RabbitMQ worker services",
      "Replaced visible captchas with Cloudflare Turnstile, including server-side token validation",
    ],
  },
  {
    period: "Jan 2024 — Jun 2024",
    role: "Intern",
    company: "Xome",
    summary:
      "Worked on XomeGPT, an internal secure AI tool, and converted to a permanent role.",
    highlights: [
      "Integrated Azure B2C authentication for secure, role-based access to an internal OpenAI-backed assistant",
      "Built automatic code-language detection with syntax highlighting and copy-to-clipboard in the chat interface",
      "Delivered UI and UX improvements across the tool",
    ],
  },
  {
    period: "Jul 2023 — Dec 2023",
    role: "Bridge course",
    company: "Xome",
    summary: "Structured fresher programme after campus recruitment.",
    highlights: [
      "Company-led training in .NET, React, Python and DBMS",
      "Product training across the auction and retail home sales platforms",
    ],
  },
];

/**
 * Recognition that isn't a formal award. Each line is traceable to the career
 * content master; colleagues are described by role rather than named.
 */
export const appreciations: Appreciation[] = [
  {
    title: "Recognised for the production incident resolution",
    detail:
      "Formal recognition from the company for leading the root cause analysis and the twenty-one-fix remediation after the production cutover.",
    source: "Company recognition",
    year: "2026",
  },
  {
    title: "Moved onto the core auction platform team",
    detail:
      "After the Portfolio+ rebuild, the principal developer asked the manager to bring me onto his team — the team that owns the auction platform.",
    source: "Principal developer",
    year: "2024",
  },
  {
    title: "Praised for the Foreclosure Sale page",
    detail:
      "Recognition from the US-based team for the quality and completeness of a feature I designed as well as built, with no designer available.",
    source: "US-based product team",
    year: "2024",
  },
  {
    title: "Endorsed for delivery speed and quality",
    detail:
      "A senior .NET developer I built the Home Value paid report feature with gave me a LinkedIn endorsement for turning work around quickly without dropping quality.",
    source: "Senior developer, LinkedIn",
    year: "2024",
  },
];

export const awards: Award[] = [
  {
    title: "Rookie of the Year",
    year: "2024",
    detail: "Selected as the top performer among fifteen new hires for the year.",
  },
  {
    title: "Star of the Month",
    year: "2024",
    detail: "Awarded for delivering the Portfolio+ vendor replacement in three months.",
  },
];
