import { site } from "@/content/site";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ExperienceExplorer } from "./experience/ExperienceExplorer";

export function Experience({ number, as = "h2" }: { number: string | null; as?: "h1" | "h2" }) {
  const copy = site.copy.experience;
  return (
    <section id="experience" aria-labelledby="experience-title" className="page-x py-24 md:py-32">
      <Reveal>
        <SectionHeading id="experience-title" as={as} number={number} label={copy.label} title={copy.headline} intro={copy.intro} />
      </Reveal>
      <ExperienceExplorer jobs={experience} nowIso={new Date().toISOString().slice(0, 7)} />
      <div className="mt-12">
        <ButtonLink href={profile.resumeUrl} variant="filled">
          Full resume
        </ButtonLink>
      </div>
    </section>
  );
}
