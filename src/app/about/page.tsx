import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { education } from "@/content/education";
import { principles } from "@/content/principles";
import { skills } from "@/content/skills";
import { formatRange } from "@/lib/format";
import { sectionNumber } from "@/lib/sections";
import { PageIntro } from "@/components/layout/PageIntro";
import { Experience } from "@/components/sections/Experience";
import { Principles } from "@/components/sections/HowIWork";
import { SkillGroups } from "@/components/sections/Skills";
import { Portrait } from "@/components/sections/hero/Portrait";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: profile.bio,
  alternates: { canonical: "/about/" },
};

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="page-x grid gap-8 border-t border-line py-16 lg:grid-cols-[16rem_1fr]">
      <h2 className="label text-accent-text">{label}</h2>
      <div>{children}</div>
    </Reveal>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About"
        title={
          <>
            <span className="font-serif font-normal">{profile.firstName} </span>
            <span className="font-serif font-normal italic text-muted">{profile.lastName}</span>
          </>
        }
        intro={profile.bio}
      />

      <div className="page-x grid gap-12 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-start">
        <div className="max-w-2xl space-y-5 text-lg">
          {profile.longBio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="pt-4">
            <ButtonLink href={profile.resumeUrl} variant="filled">Resume</ButtonLink>
          </div>
        </div>
        <Portrait />
      </div>

      {education.length > 0 ? (
        <Block label="Education">
          <ul>
            {education.map((e) => (
              <li key={e.school + e.degree} className="border-b border-line py-5 first:pt-0">
                <p className="font-mono text-xs text-accent-text">{formatRange(e.start, e.end)}</p>
                <p className="mt-1 text-xl font-bold tracking-tight">{e.degree}</p>
                <p className="text-muted">{e.school}</p>
                {e.details ? <p className="mt-2 text-sm text-muted">{e.details}</p> : null}
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {skills.length > 0 ? (
        <Block label="Skills">
          <SkillGroups />
        </Block>
      ) : null}

      {principles.length > 0 ? (
        <Block label="How I work">
          <Principles />
        </Block>
      ) : null}

      <div className="border-t border-line">
        <Experience number={sectionNumber("experience")} />
      </div>
    </>
  );
}
