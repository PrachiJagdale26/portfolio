import type { Metadata } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { PageIntro } from "@/components/layout/PageIntro";
import { WorkExplorer } from "@/components/work/WorkExplorer";

export const metadata: Metadata = {
  title: "Work",
  description: site.copy.work.intro ?? site.description,
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro label="All work" title={site.copy.work.headline} intro={site.copy.work.intro} />
      <section aria-label="Projects" className="page-x pb-32">
        <WorkExplorer projects={projects} />
      </section>
    </>
  );
}
