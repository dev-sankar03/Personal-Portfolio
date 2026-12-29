import type { Project, ProjectCategory } from "@/types";

/**
 * Case-study content. Every number here is traceable to the handoff
 * documents; nothing is estimated. Optional sections render only when present,
 * so a project can be added with as little as a summary and a stack.
 */
export const projects: Project[] = [
  {
    slug: "production-reliability-at-scale",
    title: "Production reliability at scale",
    summary:
      "Led the root cause analysis and fix for the heap exhaustion that crash-looped every pod fifteen minutes after a production cutover.",
    category: "professional",
    kind: "Reliability",
    featured: true,
    year: "2026",
    role: "Root cause analysis and remediation lead",
    team: "Investigation led solo; fixes reviewed and shipped with the platform team",
    context: "Xome — auction and real estate platform",
    stack: [
      "Next.js 16",
      "React 19",
      "Node.js",
      "V8 heap analysis",
      "Application Insights",
      "Cloudflare",
      "Kubernetes",
      "Azure App Configuration",
    ],
    visual: "heap",
    problem:
      "Xome had spent six months rebuilding a legacy WebForms frontend on Next.js 16, React 19 and .NET Core APIs. A beta rollout to roughly five thousand users ran cleanly. When traffic was switched fully to the new site, every server pod began crash-looping every fifteen to twenty minutes on JavaScript heap exhaustion. Origin latency went from about 150ms to over ten seconds, and the CMS API load rose from roughly 1,500 requests an hour to 444,000. The site was rolled back to the legacy application.",
    objectives: [
      "Find the root cause without production crash dumps or memory traces to start from",
      "Prove the diagnosis by reproducing the crash deterministically",
      "Make the platform safe to relaunch under full traffic, including bot crawlers and legacy URL floods",
      "Leave the team a record they could act on without reading git history",
    ],
    architecture: [
      {
        label: "Bot hits a legacy or junk URL",
        detail:
          "Old-site AJAX endpoints, auction-page pollers and cached-asset probes that the previous site served cheaply.",
      },
      {
        label: "Root layout renders header and footer chrome",
        detail: "Five identical, uncached CMS calls on every request — including the 404s.",
      },
      {
        label: "The page duplicates its own fetches",
        detail:
          "CMS and listing data fetched two to three times per request, because metadata generation and the render shared nothing.",
      },
      {
        label: "No timeout on any call",
        detail:
          "Nineteen of twenty HTTP clients waited forever, so hung sockets and half-built render trees piled up.",
      },
      {
        label: "Heap saturates with live objects",
        detail:
          "GC efficiency fell to about 0.34, Kubernetes OOM-killed the pod, and the loop started again.",
      },
    ],
    implementation: [
      {
        title: "Layer 1 — Reject junk before any I/O",
        body: "Regex slug validation, a bulk CMS slug allowlist cached for 24 hours behind an O(1) Set lookup, metadata guards on the /realestate and /auctions routes, a lightweight 404 route that bypasses the full layout render, and thirty-five soft-404 pages converted to real HTTP 404 responses.",
      },
      {
        title: "Layer 2 — Cache and deduplicate upstream calls",
        body: "React cache() collapsed duplicate CMS fetches from two to one and listing lookups from three to one. A reusable TTL memoizer with single-flight and stale-on-error fallback made header and footer chrome one call per window instead of five per request. Six property-detail insight widgets moved from server to client rendering with skeletons, taking a page render from about twelve upstream calls to four or five.",
      },
      {
        title: "Layer 3 — Bound every call",
        body: "Configurable Axios timeouts on all eighteen HTTP clients, a bounded keep-alive socket pool (64 sockets per host, 256 total), and a per-pod upstream concurrency limiter — a counting semaphore wrapping the heavy fetches in all three catch-all routes, with its ceiling read live from Azure App Configuration.",
      },
      {
        title: "Layer 4 — Scale and absorb",
        body: "Standalone output cut the image by about 23MB, the V8 heap ceiling was set to 59% of the pod limit so Node could GC before Kubernetes killed it, a memory-based HPA metric was added because the existing one was CPU-only, and startup probes were retuned.",
      },
    ],
    challenges: [
      {
        title: "The obvious suspect was the wrong one",
        body: "The assumption was random scanner junk, which turned out to be near-zero in the traffic. The real driver was legacy traffic the old site had served cheaply — each 404 now triggering a full server render and about four uncached CMS calls.",
      },
      {
        title: "No production traces, so the lab had to be built",
        body: "I built a local replica mirroring pod sizing — a 3GB memory limit, about 2.3GB usable heap, roughly 1.5 CPU — and reproduced the crash deterministically under load, measuring retained heap after forcing a full garbage collection.",
      },
      {
        title: "Part of the leak was not ours",
        body: "Even a lean render retained about 0.37–0.5 MiB per rendered 404, and it survived a forced GC. Heap snapshots traced it to an aborted React Server Components stream held through a framework-internal reference, matching publicly documented Next.js issues on our exact version. It is contained operationally and tracked upstream rather than claimed as fixed.",
      },
      {
        title: "Ruling things out was most of the work",
        body: "Standalone output, raising the container memory limit, downgrading Next.js, telemetry overhead and our own data fetching were each tested and eliminated. An A/B test proved that skipping the fetch before notFound() changed nothing, which is what pointed at the framework abort payload.",
      },
    ],
    outcomes: [
      "Under a sustained junk-404 flood, heap held flat near 101 MiB — it had previously crashed in about 165 seconds",
      "Upstream API calls per render dropped 60–75% across all major routes",
      "Header and footer CMS calls collapsed from about 12,700 to 6 under a 1,500-concurrency storm",
      "Single-instance capacity roughly doubled under load testing",
      "The application was relaunched into production and is running stably",
      "Separately identified and documented an unbounded semaphore wait queue as a denial-of-service vector (CWE-400, CWE-770), with a bounded-queue and wait-timeout fix, before it could be exploited",
    ],
    confidentialityNote:
      "Written up from my own root cause analysis documents. No internal URLs, pod names, screenshots or configuration secrets appear here, and the diagrams are redrawn.",
    video: null,
    github: null,
    liveUrl: null,
  },
  {
    slug: "legacy-to-dotnet-core-and-nextjs",
    title: "Legacy to .NET Core and Next.js",
    summary:
      "Modernized twenty-plus .NET Framework APIs onto .NET Core with clean architecture, then rebuilt a WebForms frontend on Next.js and React — shipped in six months.",
    category: "professional",
    kind: "Modernization",
    featured: true,
    year: "2025 — 2026",
    role: "Full-stack developer",
    team: "Team of four on the API migration; platform team on the frontend rebuild",
    context: "Xome — auction and real estate platform",
    stack: [
      ".NET Core",
      "C#",
      "Clean architecture",
      "Dapper",
      "Entity Framework",
      "Elasticsearch",
      "SQL Server",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Contentful",
    ],
    visual: "layers",
    problem:
      "The backend ran on .NET Framework, which ruled out containerized deployment and made the platform hard to evolve. The frontend was .NET WebForms. Both needed to move without losing business logic or breaking feature parity across auction, retail and content pages.",
    objectives: [
      "Migrate the APIs to .NET Core while preserving existing business logic and backward compatibility",
      "Establish architectural patterns new services could follow by default",
      "Rebuild the frontend with server rendering for SEO, at parity with the legacy application",
    ],
    architecture: [
      {
        label: "Decoupled services",
        detail:
          "Tightly coupled legacy components split into independently deployable units following clean and N-layer architecture.",
      },
      {
        label: "Data access by workload",
        detail:
          "Dapper on performance-critical read paths, Entity Framework for complex domain operations, with caching to cut redundant database calls.",
      },
      {
        label: "Cross-cutting concerns in one place",
        detail:
          "Standardized exception-handling middleware, request validation, structured logging and health check endpoints across every service.",
      },
      {
        label: "Search moved to Elasticsearch",
        detail: "Replacing legacy search, with stored-procedure and index tuning behind it.",
      },
      {
        label: "Server-rendered frontend",
        detail:
          "Next.js App Router with SSR for SEO, TanStack Query for server state, React Hook Form across input-heavy flows, and Contentful via GraphQL for landing pages.",
      },
    ],
    challenges: [
      {
        title: "Parity across a large surface",
        body: "Auction pages, property detail pages, search and listing pages, CMS-driven landing pages, buyer and seller dashboards and the supporting flows all had to match the legacy application before cutover.",
      },
      {
        title: "Learning the architecture properly",
        body: "On an earlier project a principal developer reviewed my first pass and had me redo it as a proper clean architecture. Those patterns — middleware, caching, separation of concerns — are what this migration was built on.",
      },
    ],
    outcomes: [
      "Twenty-plus APIs modernized, which made containerized Docker and Kubernetes deployment possible for the first time",
      "Deployments became simpler and more reliable",
      "The architectural patterns established here became the default for new backend services",
      "The frontend shipped in six months and validated in a beta rollout to roughly five thousand users",
      "The full cutover that followed is the subject of the reliability case study",
    ],
    confidentialityNote:
      "Described at an architectural level only. No internal screenshots or proprietary detail.",
    video: null,
    github: null,
    liveUrl: null,
  },
  {
    slug: "rider-portal",
    title: "Rider operations portal",
    summary:
      "A deployed full-stack admin portal for rider operations — performance dashboards, fleet and payroll management, and role-based access.",
    category: "personal",
    kind: "Full-stack",
    featured: true,
    year: "2025",
    role: "Co-developed with a partner — frontend and backend modules",
    team: "Two developers",
    stack: ["Next.js", ".NET Core API", "MySQL", "REST APIs", "RBAC"],
    visual: "dashboard",
    problem:
      "Logistics and delivery operators often track rider performance, vehicles and payroll in separate places, which leaves nobody with a reliable view of the business. The portal pulls those into one system.",
    objectives: [
      "Give operations a single dashboard for company-wide delivery and utilization metrics",
      "Manage the rider lifecycle, the fleet and payroll from one data model",
      "Keep access appropriate to the role — admin, manager and operational users",
    ],
    architecture: [
      {
        label: "Next.js frontend",
        detail:
          "Server rendering for fast first loads on dashboard pages, with file-based routing giving each portal module clean separation.",
      },
      {
        label: ".NET Core API with clean architecture",
        detail:
          "The same enterprise patterns used at work, with RESTful conventions, request validation middleware and structured error handling.",
      },
      {
        label: "MySQL schema across modules",
        detail:
          "Riders linked to vehicles linked to companies linked to payroll, designed to serve interconnected modules without tight coupling.",
      },
      {
        label: "Role-based access control",
        detail: "Granular permissions across admin, manager and viewer roles.",
      },
    ],
    implementation: [
      {
        title: "Performance dashboard",
        body: "Company-wide KPIs — deliveries, revenue trends, rider utilization and operational efficiency — with interactive charts and filters.",
      },
      {
        title: "Rider and fleet management",
        body: "Rider onboarding, profiles, performance tracking and status management, with vehicle assignment, maintenance scheduling and registration or insurance expiry tracking.",
      },
      {
        title: "Payroll engine",
        body: "Automated calculation from performance data with pay-period management and payment history, handling partial periods, bonus tiers and deduction rules.",
      },
      {
        title: "Multi-company support",
        body: "Separate business units or branches, each with their own riders, vehicles and operational metrics.",
      },
    ],
    challenges: [
      {
        title: "Designing a multi-module system from scratch",
        body: "Planning a schema that serves riders, vehicles, companies and payroll together without coupling them taught me more about data modelling than any single feature at work.",
      },
      {
        title: "MySQL after years of SQL Server",
        body: "Query optimization, indexing behaviour and stored-procedure syntax all differ enough to be worth learning deliberately.",
      },
      {
        title: "Financial accuracy in payroll",
        body: "Partial pay periods, tiered bonuses and deduction rules are where a dashboard stops being forgiving.",
      },
    ],
    outcomes: [
      "Completed, deployed and in use",
      "End-to-end ownership from requirement gathering and database design through deployment",
      "Shared-codebase workflow with a partner — branching, review and task division as in a professional team",
    ],
    confidentialityNote:
      "The client is not named, and any screenshots added later will have rider data removed.",
    video: null,
    github: null,
    liveUrl: null,
  },
  {
    slug: "ask-my-portfolio",
    title: "Ask My Portfolio",
    summary:
      "The AI assistant on this site: a streaming, grounded, rate-limited chat endpoint that answers only from verified portfolio content — and degrades to a keyword matcher when no API key is set.",
    category: "ai",
    kind: "AI engineering",
    featured: true,
    year: "2026",
    role: "Designed and built end to end",
    context: "This website",
    stack: [
      "Next.js route handler",
      "TypeScript",
      "Anthropic API",
      "Streaming responses",
      "Rate limiting",
      "Grounded prompting",
    ],
    visual: "assistant",
    problem:
      "Most portfolios claim AI experience with a row of logos. I wanted the claim to be testable: a visitor should be able to interrogate my background and get answers that are grounded, honest about what they don't know, and engineered like something I'd put in production.",
    objectives: [
      "Answer questions about my background, stack, projects and engineering approach from verified content only",
      "Keep the API key server-side, always",
      "Behave well under abuse and under failure",
      "Stay usable with a keyboard and a screen reader",
    ],
    architecture: [
      {
        label: "Client panel",
        detail:
          "A focus-trapped dialog that streams tokens into an aria-live region and labels every reply as AI-generated.",
      },
      {
        label: "POST /api/assistant",
        detail:
          "Validates shape before anything else: at most ten messages, 500 characters each, only user and assistant roles. Anything else is a 400.",
      },
      {
        label: "Rate limiter",
        detail:
          "A per-IP fixed window in memory, which returns 429 with a retry hint. In-memory limits reset on cold starts and are per instance — documented as a deliberate trade-off rather than hidden.",
      },
      {
        label: "Grounded system prompt",
        detail:
          "Built at request time from the same src/data files the pages render, so the assistant and the site can never disagree. The model is instructed to say it doesn't have the information rather than guess.",
      },
      {
        label: "Streamed response",
        detail:
          "Server-sent events from the model are re-emitted as a plain text stream the browser renders progressively.",
      },
      {
        label: "Fallback path",
        detail:
          "With no API key, or if the upstream call fails, a keyword matcher over the same data answers instead, labelled so nobody mistakes it for the model.",
      },
    ],
    challenges: [
      {
        title: "Grounding without a vector database",
        body: "The corpus is a few thousand words of verified content, so retrieval would be theatre. Building the system prompt from the typed data files gives exact grounding with no embedding drift — and a RAG pipeline would be the right answer only once the corpus outgrows the context window.",
      },
      {
        title: "Failure should be boring",
        body: "A missing key, a provider outage and a rate-limited visitor all need to produce something useful rather than a spinner. That is what the fallback matcher and the explicit error states are for.",
      },
    ],
    outcomes: [
      "Runs on this site; ask it anything about my work",
      "No key, no problem — the keyword fallback keeps the feature honest when the model is unavailable",
      "Input validation, rate limiting and server-only secrets, because an open LLM endpoint is somebody else's bill",
    ],
    video: null,
    github: null,
    liveUrl: null,
  },
];

export const projectFilters: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "professional", label: "Professional" },
  { id: "personal", label: "Personal" },
  { id: "ai", label: "AI Projects" },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  professional: "Professional",
  personal: "Personal",
  ai: "AI Project",
};

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbours(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}

export const featuredProjects = projects.filter((project) => project.featured);
