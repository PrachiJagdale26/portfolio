import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WorkExplorer } from "@/components/work/WorkExplorer";

export function SelectedWork({ number }: { number: string | null }) {
  const copy = site.copy.work;
  const featured = projects.filter((p) => p.featured);
  return (
    <section id="work" aria-labelledby="work-title" className="page-x py-24 md:py-32">
      <Reveal>
        <SectionHeading
          id="work-title"
          number={number}
          label={copy.label}
          title={copy.headline}
          intro={copy.intro}
          action={
            <ButtonLink href="/work/">
              View all work <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
          }
        />
      </Reveal>
      <WorkExplorer projects={featured.length > 0 ? featured : projects} />
    </section>
  );
}
