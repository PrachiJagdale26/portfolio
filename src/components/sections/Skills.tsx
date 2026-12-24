import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { skills } from "@/content/skills";
import { tools } from "@/content/tools";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { SmartLink } from "@/components/ui/SmartLink";

export function SkillGroups() {
  return (
    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
      {skills.map((g) => (
        <div key={g.category}>
          <h3 className="label text-muted">{g.category}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {g.items.map((s) => (
              <li key={s}>
                <Tag className="px-4 py-2 text-xs text-ink">{s}</Tag>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Skills({ number }: { number: string | null }) {
  const copy = site.copy.skills;
  return (
    <section id="skills" aria-labelledby="skills-title" className="page-x py-24 md:py-32">
      <Reveal>
        <SectionHeading id="skills-title" number={number} label={copy.label} title={copy.headline} intro={copy.intro} />
      </Reveal>
      {skills.length > 0 ? (
        <Reveal>
          <SkillGroups />
        </Reveal>
      ) : null}
      {tools.length > 0 ? (
        <Reveal className="mt-16">
          <ul className="grid gap-6 md:grid-cols-3">
            {tools.slice(0, 3).map((t) => (
              <li key={t.title}>
                <SmartLink
                  href={t.url}
                  className="group flex h-full flex-col gap-3 rounded-3xl border border-line bg-surface p-7 transition-transform duration-200 hover:-translate-y-1"
                >
                  <span className="label text-[10px] text-accent-text">{t.type}</span>
                  <span className="text-xl font-bold tracking-tight">{t.title}</span>
                  <span className="text-sm text-muted">{t.description}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-auto size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </SmartLink>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}
    </section>
  );
}
