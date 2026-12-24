import { site } from "@/content/site";
import { stats, marquee } from "@/content/stats";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeading";

export function Proof({ number }: { number: string | null }) {
  const shown = stats.slice(0, 4);
  return (
    <section id="proof" aria-labelledby="proof-title" className="page-x py-24 md:py-32">
      <Reveal>
        <SectionLabel number={number} label={site.copy.proof.label} />
        <h2 id="proof-title" className="headline mt-5 max-w-4xl">
          {site.copy.proof.headline}
        </h2>
      </Reveal>

      {shown.length > 0 ? (
        <Reveal className="mt-14">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {shown.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-3">
                <dt className="max-w-[16rem] text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-[clamp(3rem,7vw,6rem)] font-extrabold leading-none tracking-[-0.05em]">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      ) : null}

      {marquee.length > 0 ? (
        <div className="mt-16 border-t border-line pt-8">
          <p className="label mb-6 text-[11px] text-muted">{site.proofCaption}</p>
          {/* Focusable so keyboard users can pause it too. */}
          <div
            className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
            tabIndex={0}
            role="region"
            aria-label={site.proofCaption}
          >
            <ul className="marquee-track flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:gap-y-4">
              {[...marquee, ...marquee].map((name, i) => (
                <li
                  key={i}
                  aria-hidden={i >= marquee.length ? true : undefined}
                  className={`whitespace-nowrap pr-12 font-serif text-2xl italic text-muted md:text-3xl ${
                    i >= marquee.length ? "motion-reduce:hidden" : ""
                  }`}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </section>
  );
}
