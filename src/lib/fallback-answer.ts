import { contactCta, profile } from "@/data/profile";
import { awards, experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

/**
 * Keyword matcher over the same verified data, used when no API key is
 * configured or the upstream call fails. Answers are quoted from the data so
 * the fallback can never say something the site doesn't.
 */
interface Rule {
  keywords: string[];
  answer: () => string;
}

const reliability = projects.find(
  (project) => project.slug === "production-reliability-at-scale",
);

const rules: Rule[] = [
  {
    keywords: ["email", "contact", "reach", "hire", "freelance", "available", "resume", "résumé", "cv"],
    answer: () =>
      `Email ${profile.email} — that's the fastest route. LinkedIn: ${profile.linkedin}. GitHub: ${profile.github}. ${profile.resumeUrl ? "A résumé PDF is on the site." : "There's no résumé PDF on the site yet; ask by email."} ${contactCta.freelance}`,
  },
  {
    keywords: ["oom", "memory", "leak", "incident", "crash", "reliability", "heap", "production issue", "rca"],
    answer: () =>
      reliability
        ? `${reliability.summary} ${reliability.outcomes?.slice(0, 3).join(". ")}. Full case study: /work/${reliability.slug}.`
        : "",
  },
  {
    keywords: [".net", "dotnet", "c#", "csharp", "backend", "api", "asp.net"],
    answer: () => {
      const backend = skillGroups.find((group) => group.id === "backend");
      return `Backend is his primary stack, in production at ${profile.company}: ${backend?.items.map((item) => item.name).join(", ")}. He migrated twenty-plus .NET Framework APIs to .NET Core with clean architecture as part of a team of four, and builds ASP.NET Core APIs and RabbitMQ worker services day to day.`;
    },
  },
  {
    keywords: ["react", "next", "nextjs", "frontend", "typescript", "ui"],
    answer: () => {
      const frontend = skillGroups.find((group) => group.id === "frontend");
      return `Frontend in production: ${frontend?.items.map((item) => item.name).join(", ")}. He was part of rebuilding Xome's WebForms frontend on Next.js and React with server rendering and TanStack Query, shipped in six months, and then led the reliability work after the cutover.`;
    },
  },
  {
    keywords: ["ai", "llm", "rag", "machine learning", "openai", "anthropic", "assistant", "semantic"],
    answer: () => {
      const ai = projects.filter((project) => project.category === "ai");
      return `His LLM application work — ${skillGroups.find((group) => group.id === "ai")?.items.filter((item) => item.context === "personal").map((item) => item.name).join(", ")} — is personal and learning work, not production experience at ${profile.company}. What is professional is AI-assisted development: implementation, code review, Playwright test generation and documentation. The real implementations: ${ai.map((project) => `${project.title} (/work/${project.slug})`).join(", ")}, plus XomeGPT, an internal secure AI tool he worked on as an intern.`;
    },
  },
  {
    keywords: ["experience", "years", "how long", "tenure", "career", "background", "journey"],
    answer: () =>
      `${profile.tenure} — ${profile.experienceLine}. He joined through campus recruitment into a bridge course (${experience.at(-1)?.period}), interned, became a Software Developer Trainee, and has been ${profile.currentRole} since January 2025.`,
  },
  {
    keywords: ["project", "portfolio", "work", "built", "case study"],
    answer: () =>
      `Four case studies: ${projects.map((project) => `${project.title} — ${project.summary.replace(/\.$/, "")} (/work/${project.slug})`).join("; ")}.`,
  },
  {
    keywords: ["award", "recognition", "rookie", "star of the month"],
    answer: () =>
      awards.map((award) => `${award.title} (${award.year}): ${award.detail}`).join(" "),
  },
  {
    keywords: ["looking", "role", "opportunity", "sd2", "notice", "relocate", "location", "where"],
    answer: () =>
      `He's looking for SD2 or full-stack roles at product companies where he can take on more architectural ownership and work on performance-critical systems. He's based in ${profile.location} and open to ${profile.openTo.join(", ")}. Notice period: ${profile.noticePeriod}.`,
  },
  {
    keywords: ["approach", "how do you work", "how does he work", "process", "philosophy", "sdlc"],
    answer: () =>
      "He likes the whole arc of a feature — the requirement, the design, the implementation, and what happens to it in production. In practice: understand the requirement and its edge cases, map dependencies early, build with AI-assisted development and peer review, then check performance, security and regression impact before QA sees it.",
  },
  {
    keywords: ["education", "college", "degree", "study", "university"],
    answer: () =>
      `${profile.education.degree}, ${profile.education.college}, ${profile.education.year}.`,
  },
  {
    keywords: ["database", "sql", "elasticsearch", "search", "redis", "cache"],
    answer: () => {
      const data = skillGroups.find((group) => group.id === "data");
      return `Data and search: ${data?.items.map((item) => `${item.name} (${item.context})`).join(", ")}. SQL Server with Dapper and Elasticsearch for property search are production work; Redis is a personal project.`;
    },
  },
  {
    keywords: ["devops", "docker", "kubernetes", "azure", "deploy", "infrastructure", "k8s", "aks"],
    answer: () => {
      const infra = skillGroups.find((group) => group.id === "infrastructure");
      return `Infrastructure: ${infra?.items.map((item) => `${item.name} (${item.context})`).join(", ")}. He works with Docker, AKS deployment configuration, Azure Pipelines, App Configuration and Key Vault in production; deeper Kubernetes work is personal study.`;
    },
  },
];

const introduction = `${profile.name} — ${profile.title}, ${profile.currentRole} at ${profile.company}. ${profile.experienceLine} across C#, .NET, ASP.NET Core, React, Next.js, TypeScript, SQL Server and Elasticsearch.`;

export function fallbackAnswer(question: string): string {
  const normalized = question.toLowerCase();

  const matched = rules.find((rule) =>
    rule.keywords.some((keyword) => normalized.includes(keyword)),
  );

  if (matched) {
    const answer = matched.answer();
    if (answer) return answer;
  }

  return `${introduction} I can answer questions about his experience, his stack, his projects, the production reliability case study, or how to get in touch — try one of the suggestions, or email ${profile.email}.`;
}
