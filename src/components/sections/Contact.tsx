import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { profile } from "@/content/profile";
import { mailto } from "@/lib/links";
import { pad } from "@/lib/format";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { SmartLink } from "@/components/ui/SmartLink";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmail } from "./contact/CopyEmail";

export function Contact({ number }: { number: string | null }) {
  const copy = site.copy.contact;
  const social = (kind: string) => profile.socials.find((s) => s.kind === kind)?.url;
  const rows = [
    { label: "Resume", detail: "PDF", href: profile.resumeUrl },
    { label: "Email", detail: profile.email, href: mailto(profile.email), extra: <CopyEmail email={profile.email} /> },
    { label: "LinkedIn", detail: "Profile", href: social("linkedin") },
    { label: "GitHub", detail: "Code", href: social("github") },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="page-x py-24 md:py-32">
      <div className="grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <Reveal>
          <SectionLabel number={number} label={copy.label} />
          <h2 id="contact-title" className="headline mt-5">
            {copy.headline}
          </h2>
          <ol className="mt-12 border-t border-line">
            {rows.map((r, i) => (
              <li key={r.label} className="flex flex-wrap items-center gap-3 border-b border-line">
                <SmartLink
                  href={r.href}
                  className="group flex min-h-16 flex-1 items-center gap-5 py-4"
                  inactiveClassName="flex min-h-16 flex-1 items-center gap-5 py-4"
                >
                  <span className="font-mono text-xs text-accent-text">{pad(i + 1)}</span>
                  <span className="text-xl font-bold tracking-tight md:text-2xl">{r.label}</span>
                  <span className="hidden truncate text-sm text-muted sm:inline">{r.detail}</span>
                  <ArrowRight
                    aria-hidden
                    className="ml-auto size-5 transition-transform duration-200 ease-out-soft group-hover:translate-x-1.5"
                  />
                </SmartLink>
                {r.extra}
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="flex flex-col items-start gap-8 lg:items-end">
          {/* Two stacked copies: the filled one fades in on hover (opacity only). */}
          <p
            aria-hidden
            className="group relative select-none font-display text-[clamp(4.5rem,15vw,13rem)] font-extrabold leading-[0.85] tracking-[-0.06em]"
          >
            <span className="outline-word">{site.contactWord}</span>
            <span className="absolute inset-0 text-accent-text opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {site.contactWord}
            </span>
          </p>
          {profile.availability.available ? (
            <p className="inline-flex items-center gap-3 text-muted">
              <span className="pulse-dot relative size-2.5 rounded-full bg-ok" aria-hidden />
              {profile.openTo}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
