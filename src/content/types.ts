/*
 * Types for everything in src/content. Components only read these shapes, so
 * editing a content file never needs a component change.
 *
 * Link rule: a URL that is empty, contains "{{" or points at example.com is
 * treated as "not set yet" and renders as an inactive label, never a broken link.
 */

/** "YYYY-MM", e.g. "2023-04". */
export type YearMonth = string;

export type PersonaId = "recruiter" | "manager" | "engineer" | "browsing";

export type SectionId =
  | "hero"
  | "proof"
  | "experience"
  | "work"
  | "process"
  | "skills"
  | "writing"
  | "contact";

export type HeroButton = "resume" | "linkedin" | "email";

export type SocialKind = "linkedin" | "github" | "x" | "website" | "other";

export interface Social {
  kind: SocialKind;
  /** Shown in the footer and contact rows. */
  label: string;
  url: string;
}

export interface SectionCopy {
  /** Mono label after the number, e.g. "Experience". */
  label: string;
  headline: string;
  intro?: string;
}

export interface SiteConfig {
  url: string;
  title: string;
  description: string;
  /** The one place to change the accent. Dark and light need separate values for contrast. */
  accent: { dark: string; light: string; textDark: string; textLight: string };
  /** Home sections in display order. Set enabled: false to hide one; numbers re-flow. */
  sections: { id: SectionId; enabled: boolean }[];
  features: { intro: boolean; visitorPicker: boolean; faq: boolean };
  copy: Record<Exclude<SectionId, "hero">, SectionCopy>;
  /** Caption above the marquee in the Proof section. */
  proofCaption: string;
  /** The huge outlined word in the contact section. */
  contactWord: string;
  heroButtonOrder: Record<PersonaId, HeroButton[]>;
}

export interface Profile {
  firstName: string;
  lastName: string;
  roles: string[];
  availability: { available: boolean; label: string };
  openTo: string;
  location: string;
  currentRole: string;
  focus: string;
  bio: string;
  longBio: string[];
  personaSummaries: Record<PersonaId, string>;
  portrait: string;
  portraitAlt: string;
  /** "cutout" for a transparent PNG over the shape, "photo" for a normal photo with a background. */
  portraitStyle: "cutout" | "photo";
  resumeUrl: string;
  email: string;
  socials: Social[];
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Job {
  company: string;
  role: string;
  start: YearMonth;
  /** "present" for a current role. */
  end: YearMonth | "present";
  location: string;
  projects: string[];
  theme: string;
  description: string;
  highlights: string[];
  tags: string[];
  url: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface Project {
  /** URL segment: lowercase letters, numbers and dashes. */
  slug: string;
  title: string;
  /** Leave out when you don't know it; nothing is shown then. */
  year?: number;
  category: string;
  company: string;
  summary: string;
  outcome: string;
  role: string;
  timeline: string;
  stack: string[];
  problem: string;
  approach: string;
  result: string;
  cover: ImageRef;
  /** Optional silent looping video (MP4 in public/videos/) shown instead of the
   *  cover image; cover.src is then its poster frame. Keep it short and small. */
  coverVideo?: string;
  gallery: ImageRef[];
  repoUrl: string;
  demoUrl: string;
  featured: boolean;
}

export interface Principle {
  title: string;
  body: string;
}

export interface Testimonial {
  /** First part of the quote, set upright. */
  quote: string;
  /** Second part, set italic and muted. Optional. */
  quoteEmphasis?: string;
  name: string;
  role: string;
  company: string;
  photo?: string;
  url?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Tool {
  type: string;
  title: string;
  description: string;
  url: string;
}

export interface Education {
  school: string;
  degree: string;
  start: YearMonth;
  end: YearMonth | "present";
  details?: string;
}

export interface Recognition {
  title: string;
  issuer: string;
  /** Leave out when the source gives no date. */
  year?: number;
  description?: string;
  url?: string;
  /** "publication" lists it under Publications; anything else under Awards & certifications. */
  kind?: "publication";
}

export interface Article {
  title: string;
  excerpt: string;
  /** "YYYY-MM-DD" */
  date: string;
  readMinutes: number;
  url: string;
  thumbnail: ImageRef;
  featured?: boolean;
}

export interface Faq {
  question: string;
  answer: string;
}
