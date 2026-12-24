import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { pad } from "@/lib/format";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Img } from "@/components/ui/Img";
import { Cover } from "@/components/ui/Cover";

// Static export: every case study is generated at build time, nothing else.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    // Social sites can't show SVG, so placeholder covers fall back to the site image.
    openGraph: { title: p.title, description: p.summary, images: [{ url: p.cover.src.endsWith(".svg") ? "/og.png" : p.cover.src }] },
  };
}

function Block({ title, children }: { title: string; children: string }) {
  if (!children) return null;
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-10">
      <h2 className="label text-muted">{title}</h2>
      <p className="max-w-3xl text-lg">{children}</p>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: "Role", value: p.role },
    { label: "Timeline", value: p.timeline },
    { label: "Year", value: p.year ? String(p.year) : "" },
    { label: "Category", value: p.category },
  ].filter((f) => f.value);

  return (
    <article className="page-x pb-24 pt-40 lg:pt-36">
      <Link href="/work/" className="label inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink">
        <ArrowLeft className="size-3.5" aria-hidden /> All work
      </Link>

      <header className="mt-6 max-w-5xl">
        <SectionLabel number={pad(index + 1)} label={p.company} />
        <h1 className="headline mt-5 text-[clamp(2.5rem,7vw,6rem)]">{p.title}</h1>
        {p.summary ? <p className="mt-6 max-w-2xl text-xl text-muted">{p.summary}</p> : null}
      </header>

      <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-line md:grid-cols-4">
        {facts.map((f, i) => (
          <div key={f.label} className={`p-5 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
            <dt className="label text-[10px] text-muted">{f.label}</dt>
            <dd className="mt-1 font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>

      {p.stack.length > 0 ? (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
          {p.stack.map((s) => (
            <li key={s}><Tag>{s}</Tag></li>
          ))}
        </ul>
      ) : null}

      {/* Empty URLs hide the button; unfilled ones show it inactive. */}
      {p.repoUrl || p.demoUrl ? (
        <div className="mt-8 flex flex-wrap gap-3">
          {p.demoUrl ? (
            <ButtonLink href={p.demoUrl} variant="filled">Live demo <ArrowUpRight className="size-4" aria-hidden /></ButtonLink>
          ) : null}
          {p.repoUrl ? (
            <ButtonLink href={p.repoUrl}>Source code <ArrowUpRight className="size-4" aria-hidden /></ButtonLink>
          ) : null}
        </div>
      ) : null}

      <div className="mt-12 overflow-hidden rounded-3xl border border-line">
        <Cover image={p.cover} video={p.coverVideo} width={1600} height={1000} priority className="w-full object-cover" />
      </div>

      <div className="mt-16">
        <Block title="Problem">{p.problem}</Block>
        <Block title="Approach">{p.approach}</Block>
        <Block title="Outcome">{p.result}</Block>
      </div>

      {p.gallery.length > 0 ? (
        <section aria-label="Gallery" className="mt-6 grid gap-6 md:grid-cols-2">
          {p.gallery.map((g) => (
            <figure key={g.src} className="overflow-hidden rounded-3xl border border-line">
              <Img src={g.src} alt={g.alt} width={1600} height={1000} className="w-full object-cover" />
            </figure>
          ))}
        </section>
      ) : null}

      {projects.length > 1 ? (
        <Link href={`/work/${next.slug}/`} className="group mt-24 flex items-end justify-between gap-6 border-t border-line pt-10">
          <span className="min-w-0">
            <span className="label text-muted">Next project</span>
            <span className="headline mt-4 block [overflow-wrap:anywhere]">{next.title}</span>
          </span>
          <ArrowRight className="mb-2 size-8 shrink-0 transition-transform duration-200 group-hover:translate-x-2" aria-hidden />
        </Link>
      ) : null}
    </article>
  );
}
