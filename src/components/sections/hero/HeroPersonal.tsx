"use client";

import { Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import type { HeroButton } from "@/content/types";
import { usePersona } from "@/lib/persona";
import { mailto } from "@/lib/links";
import { ButtonLink } from "@/components/ui/Button";

// These two pieces change with the visitor picker; with it off they always
// show the default bio and button order.
function useActivePersona() {
  const persona = usePersona();
  return site.features.visitorPicker ? persona ?? "browsing" : "browsing";
}

export function HeroSummary() {
  const persona = useActivePersona();
  const text = persona === "browsing" ? profile.bio : profile.personaSummaries[persona];
  return <p className="max-w-xl text-lg text-muted">{text}</p>;
}

export function HeroButtons() {
  const persona = useActivePersona();
  const linkedin = profile.socials.find((s) => s.kind === "linkedin")?.url;
  const buttons: Record<HeroButton, React.ReactNode> = {
    resume: (
      <ButtonLink key="resume" href={profile.resumeUrl} variant="filled">
        Resume
      </ButtonLink>
    ),
    linkedin: (
      <ButtonLink key="linkedin" href={linkedin}>
        LinkedIn
      </ButtonLink>
    ),
    email: (
      <ButtonLink key="email" href={mailto(profile.email)}>
        <Mail className="size-4" aria-hidden /> Email
      </ButtonLink>
    ),
  };
  return <div className="flex flex-wrap gap-3">{site.heroButtonOrder[persona].map((b) => buttons[b])}</div>;
}
