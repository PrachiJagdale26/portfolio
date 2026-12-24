import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { writing } from "@/content/writing";
import type { Article } from "@/content/types";
import { formatDate } from "@/lib/format";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { Img } from "@/components/ui/Img";

function Meta({ a }: { a: Article }) {
  return (
    <p className="font-mono text-xs text-muted">
      <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readMinutes} min read
    </p>
  );
}

export function FeaturedArticle({ a }: { a: Article }) {
  return (
    <SmartLink href={a.url} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="aspect-[3/2] overflow-hidden border-b border-line">
        <Img src={a.thumbnail.src} alt={a.thumbnail.alt} width={1200} height={800}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-7">
        <Meta a={a} />
        <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{a.title}</h3>
        <p className="text-muted">{a.excerpt}</p>
      </div>
    </SmartLink>
  );
}

export function ArticleRow({ a }: { a: Article }) {
  return (
    <SmartLink href={a.url} className="group grid grid-cols-[minmax(0,1fr)_auto] gap-5 border-b border-line py-6">
      <div className="flex flex-col gap-2">
        <Meta a={a} />
        <h3 className="flex items-start gap-2 text-xl font-bold tracking-tight">
          {a.title}
          <ArrowUpRight aria-hidden className="mt-1 size-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{a.excerpt}</p>
      </div>
      <Img src={a.thumbnail.src} alt="" width={240} height={160} className="h-20 w-28 rounded-xl border border-line object-cover md:h-24 md:w-36" />
    </SmartLink>
  );
}

export function Writing({ number }: { number: string | null }) {
  const copy = site.copy.writing;
  const featured = writing.find((a) => a.featured) ?? writing[0];
  const rest = writing.filter((a) => a !== featured).slice(0, 4);
  return (
    <section id="writing" aria-labelledby="writing-title" className="page-x py-24 md:py-32">
      <Reveal>
        <SectionHeading
          id="writing-title"
          number={number}
          label={copy.label}
          title={copy.headline}
          intro={copy.intro}
          action={<ButtonLink href="/writing/">All writing <ArrowUpRight className="size-4" aria-hidden /></ButtonLink>}
        />
      </Reveal>
      <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <FeaturedArticle a={featured} />
        <ul className="border-t border-line lg:border-t-0">
          {rest.map((a) => (
            <li key={a.title}>
              <ArticleRow a={a} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
