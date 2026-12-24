import { site } from "@/content/site";
import { stats, marquee } from "@/content/stats";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { principles } from "@/content/principles";
import { testimonials } from "@/content/testimonials";
import { skills } from "@/content/skills";
import { tools } from "@/content/tools";
import { writing } from "@/content/writing";
import { recognition } from "@/content/recognition";
import type { SectionId } from "@/content/types";

// A section switched on in site.ts still hides itself when it has nothing to
// show, so an empty list never renders an empty block.
const hasContent: Record<SectionId, boolean> = {
  hero: true,
  proof: stats.length > 0 || marquee.length > 0,
  experience: experience.length > 0,
  work: projects.length > 0,
  process: principles.length > 0 || testimonials.length > 0,
  skills: skills.length > 0 || tools.length > 0,
  writing: writing.length > 0,
  contact: true,
};

export interface VisibleSection {
  id: SectionId;
  /** "01", "02"… The hero is not numbered. */
  number: string | null;
  label: string;
}

export function getVisibleSections(): VisibleSection[] {
  let n = 0;
  return site.sections
    .filter((s) => s.enabled && hasContent[s.id])
    .map((s) => {
      if (s.id === "hero") return { id: s.id, number: null, label: "Home" };
      n += 1;
      return { id: s.id, number: String(n).padStart(2, "0"), label: site.copy[s.id].label };
    });
}

export function sectionNumber(id: SectionId): string | null {
  return getVisibleSections().find((s) => s.id === id)?.number ?? null;
}

export interface NavItem {
  label: string;
  href: string;
}

export function getNavItems(): NavItem[] {
  const items: (NavItem & { show: boolean })[] = [
    { label: "Home", href: "/", show: true },
    { label: "Work", href: "/work/", show: projects.length > 0 },
    { label: "About", href: "/about/", show: true },
    { label: "Recognition", href: "/recognition/", show: recognition.length > 0 },
    { label: "Writing", href: "/writing/", show: writing.length > 0 },
  ];
  return items.filter((i) => i.show).map(({ label, href }) => ({ label, href }));
}
