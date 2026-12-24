import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { recognition } from "@/content/recognition";
import type { Recognition } from "@/content/types";
import { PageIntro } from "@/components/layout/PageIntro";
import { SmartLink } from "@/components/ui/SmartLink";

export const metadata: Metadata = {
  title: "Recognition",
  description: "Publications, awards and certifications.",
  alternates: { canonical: "/recognition/" },
};

function Group({ title, items }: { title: string; items: Recognition[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-label={title} className="mb-20 last:mb-0">
      <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-muted">{title}</h2>
      <ol className="border-t border-line">
        {items.map((r, i) => (
          <li key={i} className="grid gap-3 border-b border-line py-8 md:grid-cols-[8rem_1fr_auto] md:items-baseline md:gap-10">
            <span className="font-mono text-sm text-accent-text">{r.year ?? ""}</span>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">{r.title}</h3>
              <p className="text-muted">{r.issuer}</p>
              {r.description ? <p className="mt-3 max-w-2xl text-muted">{r.description}</p> : null}
            </div>
            {r.url ? (
              <SmartLink href={r.url} className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em]">
                View <ArrowUpRight className="size-3.5" aria-hidden />
              </SmartLink>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function RecognitionPage() {
  // Shown in the order of recognition.ts, since some entries have no date to sort by.
  const publications = recognition.filter((r) => r.kind === "publication");
  const awards = recognition.filter((r) => r.kind !== "publication");
  return (
    <>
      <PageIntro label="Recognition" title={publications.length ? "Publications & awards" : "Awards & recognition"} />
      <div className="page-x pb-32">
        {recognition.length === 0 ? (
          <p className="text-muted">Nothing listed yet.</p>
        ) : (
          <>
            <Group title="Publications" items={publications} />
            <Group title="Awards & certifications" items={awards} />
          </>
        )}
      </div>
    </>
  );
}
