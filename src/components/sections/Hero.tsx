import { profile } from "@/content/profile";
import { RoleRotator } from "./hero/RoleRotator";
import { HeroButtons, HeroSummary } from "./hero/HeroPersonal";
import { Portrait } from "./hero/Portrait";

export function Hero({ nextId }: { nextId?: string }) {
  const facts = [
    { label: "Based", value: profile.location },
    { label: "Now", value: profile.currentRole },
    { label: "Focus", value: profile.focus },
  ];

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="page-x relative flex min-h-dvh items-center overflow-hidden pt-40 pb-24 lg:pt-28"
    >
      {/* The single soft glow that gives the hero depth. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-[15%] -z-10 size-[min(80vw,900px)] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
      />

      <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="hero-in order-2 flex flex-col gap-6 lg:order-1">
          <h1 id="hero-title" className="break-words font-serif text-[clamp(3rem,7.5vw,6.75rem)] leading-[0.92] tracking-[-0.03em]">
            {profile.firstName}{" "}
            <span className="block italic text-muted">{profile.lastName}</span>
          </h1>

          <p className="font-display text-[clamp(1rem,2vw,1.5rem)] font-extrabold uppercase tracking-[-0.01em] text-accent-text">
            <RoleRotator roles={profile.roles} />
          </p>

          {profile.availability.available ? (
            <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-ok/40 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ok-text">
              <span className="pulse-dot relative size-2 rounded-full bg-ok" aria-hidden />
              {profile.availability.label}
            </p>
          ) : null}

          {profile.openTo ? <p className="text-lg font-medium">{profile.openTo}</p> : null}
          <HeroSummary />

          <dl className="grid grid-cols-1 overflow-hidden rounded-2xl border border-line sm:grid-cols-3">
            {facts.map((f, i) => (
              <div key={f.label} className={`px-5 py-4 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}>
                <dt className="label text-[10px] text-muted">{f.label}</dt>
                <dd className="mt-1 text-sm font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          <HeroButtons />
        </div>

        <div className="order-1 lg:order-2">
          <Portrait />
        </div>
      </div>

      {nextId ? (
      <a
        href={`#${nextId}`}
        className="label absolute bottom-8 right-[clamp(18px,6vw,96px)] hidden min-h-11 flex-col items-center gap-3 text-[10px] text-muted md:flex"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="h-10 w-px bg-line" aria-hidden />
      </a>
      ) : null}
    </section>
  );
}
