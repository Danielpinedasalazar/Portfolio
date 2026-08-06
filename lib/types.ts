import type { LucideIcon } from "lucide-react";

/**
 * A project entry.
 *
 * The narrative fields (problem / decisions / outcome) are what separate a
 * case study from a screenshot with a tech list. They are optional so a
 * project can be added before its write-up exists; the card renders whatever
 * is present.
 */
export interface Project {
  /** Stable identifier — used as the React key and as an anchor target. */
  slug: string;
  title: string;
  /** One line. What it is, for someone who has three seconds. */
  tagline: string;
  /** The situation the project responds to. */
  problem?: string;
  /** Engineering choices worth defending, and why they were made. */
  decisions?: string[];
  /** What shipped, ideally with a number attached. */
  outcome?: string;
  stack: string[];
  category: ProjectCategory;
  image: {
    src: string;
    /** Describes the screenshot's content, not the project. */
    alt: string;
    width: number;
    height: number;
  };
  links: {
    live?: string;
    /** Label for the live link — not every demo is a "Live Demo". */
    liveLabel?: string;
    repo?: string;
  };
  /** Renders across two grid columns on large screens. */
  featured?: boolean;
}

export type ProjectCategory =
  | "Data Engineering"
  | "Machine Learning"
  | "Web Development";

export interface ExperienceEntry {
  slug: string;
  company: string;
  role: string;
  /** Machine-readable start/end for <time>; end omitted means present. */
  start: string;
  end?: string;
  /** Human-facing period label. */
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  slug: string;
  category: string;
  icon: LucideIcon;
  /** Ordered most-relevant first — the list is read, not scanned. */
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}
