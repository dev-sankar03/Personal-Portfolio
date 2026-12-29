import type { SkillGroup } from "@/types";

/**
 * `context` keeps the page honest: "production" means shipped at Xome,
 * "personal" means personal or learning projects. The UI marks the difference.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    description: "APIs and background processing that carry the auction platform.",
    items: [
      { name: "C#", context: "production" },
      { name: ".NET", context: "production" },
      { name: "ASP.NET Core", context: "production" },
      { name: "Web APIs", context: "production" },
      { name: "Worker Services", context: "production" },
      { name: "Clean architecture", context: "production" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Server-rendered React for SEO-critical, data-heavy pages.",
    items: [
      { name: "React", context: "production" },
      { name: "Next.js", context: "production" },
      { name: "TypeScript", context: "production" },
      { name: "JavaScript", context: "production" },
      { name: "Tailwind CSS", context: "production" },
      { name: "TanStack Query", context: "production" },
    ],
  },
  {
    id: "data",
    title: "Database & Search",
    description: "Relational data, property search and caching layers.",
    items: [
      { name: "SQL Server", context: "production" },
      { name: "Dapper", context: "production" },
      { name: "Elasticsearch", context: "production" },
      { name: "Memcached", context: "production" },
      { name: "Redis", context: "personal" },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Integration",
    description: "How the services talk to each other, and what happens when they don't.",
    items: [
      { name: "REST APIs", context: "production" },
      { name: "RabbitMQ / MassTransit", context: "production" },
      { name: "SignalR & WebSockets", context: "production" },
      { name: "Background processing", context: "production" },
      { name: "System design", context: "personal" },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    description: "Containers, pipelines and the Azure services around them.",
    items: [
      { name: "Docker", context: "production" },
      { name: "AKS deployments", context: "production" },
      { name: "Azure Pipelines", context: "production" },
      { name: "App Configuration & Key Vault", context: "production" },
      { name: "Kubernetes depth", context: "personal" },
    ],
  },
  {
    id: "ai",
    title: "AI Engineering",
    description:
      "AI-assisted development is part of daily work; the LLM application engineering is my own.",
    items: [
      { name: "LLM APIs", context: "personal" },
      { name: "Retrieval-augmented generation", context: "personal" },
      { name: "Semantic search", context: "personal" },
      { name: "Streaming chat interfaces", context: "personal" },
      { name: "AI-assisted SDLC", context: "production" },
    ],
  },
];

export const skillLegend = {
  production: "Shipped in production at Xome",
  personal: "Personal or learning projects",
} as const;
