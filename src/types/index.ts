export type ProjectCategory = "professional" | "personal" | "ai";

export type SkillContext = "production" | "personal";

export interface Skill {
  name: string;
  context: SkillContext;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: Skill[];
}

export interface ProjectVideo {
  /** Path under /public, e.g. "/videos/rider-portal.mp4". */
  src: string;
  poster: string;
  captionsSrc?: string;
  transcript?: string;
  description: string;
}

export interface ProjectChallenge {
  title: string;
  body: string;
}

export interface ArchitectureStage {
  label: string;
  detail: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One line for cards and metadata. */
  summary: string;
  category: ProjectCategory;
  /** Short badge shown on the card, e.g. "Reliability". */
  kind: string;
  stack: string[];
  year: string;
  role?: string;
  team?: string;
  context?: string;
  featured?: boolean;
  problem?: string;
  objectives?: string[];
  architecture?: ArchitectureStage[];
  implementation?: ProjectChallenge[];
  challenges?: ProjectChallenge[];
  outcomes?: string[];
  confidentialityNote?: string;
  video?: ProjectVideo | null;
  screenshots?: { src: string; alt: string }[];
  github?: string | null;
  liveUrl?: string | null;
  /** Picks the abstract SVG rendered in place of a screenshot. */
  visual: "heap" | "layers" | "dashboard" | "assistant";
}

export interface ExperienceEntry {
  period: string;
  role: string;
  company?: string;
  summary: string;
  highlights: string[];
  current?: boolean;
}

export interface Award {
  title: string;
  year: string;
  detail: string;
}

export interface Appreciation {
  /** What was recognised. */
  title: string;
  detail: string;
  /** Who it came from, kept role-level rather than naming colleagues. */
  source: string;
  year: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
