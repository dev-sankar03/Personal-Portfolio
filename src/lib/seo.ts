import { profile } from "@/data/profile";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const siteName = `${profile.name} — ${profile.title}`;

export const siteDescription = `${profile.title} with ${profile.experienceLine} across C#, .NET, ASP.NET Core, React, Next.js, TypeScript, SQL Server and Elasticsearch. Case studies in production reliability, legacy modernization and AI engineering.`;

export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    url: siteUrl,
    sameAs: [profile.linkedin, profile.github],
    worksFor: { "@type": "Organization", name: profile.company },
    address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.college,
    },
    knowsAbout: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "React",
      "Next.js",
      "TypeScript",
      "SQL Server",
      "Elasticsearch",
      "RabbitMQ",
      "Docker",
      "Kubernetes",
      "LLM application engineering",
    ],
  };
}

export function caseStudyJsonLd(input: {
  title: string;
  summary: string;
  slug: string;
  year: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.summary,
    url: absoluteUrl(`/work/${input.slug}`),
    datePublished: input.year.slice(0, 4),
    author: { "@type": "Person", name: profile.name, url: siteUrl },
  };
}
