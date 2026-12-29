/**
 * Verified personal details. Everything the site says about Sankar comes
 * from this file and its siblings — never from component JSX.
 */
export const profile = {
  name: "Sankaranarayanan TN",
  shortName: "Sankar",
  /** Defensible in an interview; the AI work is mostly personal, so it is a supporting line. */
  title: "Full-Stack Software Engineer",
  aiLine: "Building AI-assisted products and intelligent web experiences",
  currentRole: "Software Developer I",
  company: "Xome",
  companyBlurb:
    "a US-based real estate technology company that runs online property auctions and retail home sales",
  tenure: "nearly three years at Xome",
  experienceLine: "2.5+ years of production experience",
  location: "Coimbatore (Pollachi), Tamil Nadu",
  openTo: ["Bangalore", "Chennai", "Coimbatore"],
  availability: "Open to new roles",
  noticePeriod: "2 months",
  email: "Sankar03.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/sankaranarayanan-tn-738b83244/",
  github: "https://github.com/dev-sankar03",
  /** Set to "/resume.pdf" once the file is added to /public. */
  resumeUrl: null as string | null,
  /** Cut-out portrait in /public. Set to null to show a monogram instead. */
  photoUrl: "/sankar-hero.png" as string | null,
  photoAlt: "Sankaranarayanan TN",
  education: {
    degree: "B.E. Electronics and Communication Engineering",
    college: "Sri Eshwar College of Engineering",
    year: "2024",
  },
} as const;

export const hero = {
  greeting: `Hi, I'm ${profile.shortName}.`,
  /** Oversized background lettering behind the portrait. */
  watermark: ["Full", "Stack"],
  headline: ["Building intelligent applications.", "Engineering seamless digital experiences."],
  supporting:
    "I build scalable web applications and intelligent digital experiences by combining modern frontend technologies, robust backend systems, and AI-powered solutions.",
  description:
    "I'm a full-stack engineer at Xome, where I work across .NET Core APIs, React and Next.js, SQL Server, Elasticsearch and RabbitMQ — from real-time auction features to the production incident that taught me the most.",
} as const;

export const about = {
  lead: "I'm a software engineer who likes the whole arc of a feature — the requirement, the design, the implementation, and what happens to it in production.",
  paragraphs: [
    "My experience spans full-stack development: designing responsive interfaces with React and Next.js, and building backend services, APIs and worker services with C# and ASP.NET Core. At Xome I work on the auction and real estate platform across roughly twelve repositories — live bidding over SignalR and WebSockets, property search on Elasticsearch, buyer and seller dashboards, CMS-driven landing pages, and the APIs behind the mobile app.",
    "I enjoy working across the entire application lifecycle — understanding business requirements, designing solutions, implementing features, optimizing performance, and delivering production-ready applications. The work I'm proudest of is the least glamorous: leading the root cause analysis when our pods started crash-looping fifteen minutes into a production cutover, and shipping twenty-one fixes across four layers so the relaunch held.",
    "I'm particularly interested in AI-powered software, scalable architectures, system design, and continuously improving the way software is built. I practice AI-assisted development daily — across implementation, code review, test generation and documentation — and I build my own AI projects to understand the engineering underneath, including the assistant on this site.",
  ],
  lookingFor:
    "I'm looking for SD2 or full-stack roles at product companies where I can take on more architectural ownership and work on performance-critical systems.",
} as const;

export const contactCta = {
  headline: "Have an interesting idea? Let's build something meaningful.",
  body: "I'm open to full-time roles, freelance collaboration and conversations about hard engineering problems. The fastest way to reach me is email.",
  freelance:
    "Available for selective freelance work — full-stack web applications, .NET APIs and performance or reliability reviews.",
} as const;

/** How Sankar ships a feature end to end. Source: Career Content Master §5.5. */
export const workflow = [
  {
    phase: "Understand",
    steps: [
      "Break the requirement down to user impact, edge cases and business logic before writing code",
      "Align with product on ambiguities, acceptance criteria and scope",
      "Evaluate the technical approach, data flow and system design",
    ],
  },
  {
    phase: "De-risk",
    steps: [
      "Map external, third-party and cross-team dependencies",
      "Escalate blockers early, before they become surprises",
    ],
  },
  {
    phase: "Build",
    steps: [
      "Implement with AI-assisted development; raise clean, documented pull requests",
      "Review peers' code to keep quality and context shared across the team",
    ],
  },
  {
    phase: "Verify",
    steps: [
      "Assess performance, resource usage and security impact before it leaves development",
      "Map which existing functionality the change can affect and tell QA",
      "Write automated tests with Playwright, then dev-test happy paths, edges and regressions",
    ],
  },
] as const;
