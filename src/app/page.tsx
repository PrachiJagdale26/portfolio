import type { ReactNode } from "react";
import type { SectionId } from "@/content/types";
import { profile } from "@/content/profile";
import { getVisibleSections } from "@/lib/sections";
import { SectionRail } from "@/components/layout/SectionRail";
import { Hero } from "@/components/sections/Hero";
import { Proof } from "@/components/sections/Proof";
import { Experience } from "@/components/sections/Experience";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { HowIWork } from "@/components/sections/HowIWork";
import { Skills } from "@/components/sections/Skills";
import { Writing } from "@/components/sections/Writing";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const sections = getVisibleSections();
  const render: Record<SectionId, (n: string | null) => ReactNode> = {
    hero: () => <Hero nextId={sections[1]?.id} />,
    proof: (n) => <Proof number={n} />,
    experience: (n) => <Experience number={n} />,
    work: (n) => <SelectedWork number={n} />,
    process: (n) => <HowIWork number={n} />,
    skills: (n) => <Skills number={n} />,
    writing: (n) => <Writing number={n} />,
    contact: (n) => <Contact number={n} />,
  };

  return (
    <>
      {/* The hero holds the page's h1; keep one even when the hero is switched off. */}
      {sections.some((s) => s.id === "hero") ? null : (
        <h1 className="sr-only">
          {profile.firstName} {profile.lastName}
        </h1>
      )}
      <div className={sections[0]?.id === "hero" ? "" : "pt-28"} />
      {sections.map((s) => (
        <div key={s.id} className="border-b border-line last:border-b-0">
          {render[s.id](s.number)}
        </div>
      ))}
      <SectionRail items={sections.map(({ id, label }) => ({ id, label }))} />
    </>
  );
}
