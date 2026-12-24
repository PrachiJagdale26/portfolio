import type { Metadata } from "next";
import { site } from "@/content/site";
import { writing } from "@/content/writing";
import { PageIntro } from "@/components/layout/PageIntro";
import { ArticleRow, FeaturedArticle } from "@/components/sections/Writing";

export const metadata: Metadata = {
  title: "Writing",
  description: site.copy.writing.intro ?? site.description,
  alternates: { canonical: "/writing/" },
};

export default function WritingPage() {
  const sorted = [...writing].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((a) => a.featured);
  const rest = sorted.filter((a) => a !== featured);
  return (
    <>
      <PageIntro label="Writing" title={site.copy.writing.headline} intro={site.copy.writing.intro} />
      <section aria-label="Articles" className="page-x pb-32">
        {sorted.length === 0 ? <p className="text-muted">Nothing published yet.</p> : null}
        {featured ? (
          <div className="mb-12 max-w-4xl">
            <FeaturedArticle a={featured} />
          </div>
        ) : null}
        <ul className="border-t border-line">
          {rest.map((a) => (
            <li key={a.title}>
              <ArticleRow a={a} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
