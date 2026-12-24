import { site } from "@/content/site";
import { principles } from "@/content/principles";
import { testimonials } from "@/content/testimonials";
import { pad } from "@/lib/format";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Testimonials } from "./process/Testimonials";

export function Principles() {
  return (
    <ol className="border-t border-line">
      {principles.map((p, i) => (
        <li key={i} className="grid gap-3 border-b border-line py-8 md:grid-cols-[6rem_1fr_1.2fr] md:items-baseline md:gap-8 md:py-10">
          <span className="font-mono text-sm text-accent-text">{pad(i + 1)}</span>
          <h3 className="font-display text-[clamp(1.5rem,3vw,2.5rem)] font-extrabold leading-none tracking-[-0.03em]">{p.title}</h3>
          <p className="text-lg text-muted">{p.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function HowIWork({ number }: { number: string | null }) {
  const copy = site.copy.process;
  return (
    <section id="process" aria-labelledby="process-title" className="page-x py-24 md:py-32">
      <Reveal>
        <SectionHeading id="process-title" number={number} label={copy.label} title={copy.headline} intro={copy.intro} />
      </Reveal>
      {principles.length > 0 ? (
        <Reveal>
          <Principles />
        </Reveal>
      ) : null}
      {testimonials.length > 0 ? (
        <Reveal className="mt-16">
          <Testimonials items={testimonials} />
        </Reveal>
      ) : null}
    </section>
  );
}
