import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { pad } from "@/lib/format";
import { Cover } from "@/components/ui/Cover";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/work/${project.slug}/`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-transform duration-200 ease-out-soft hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <Cover
          image={project.cover}
          video={project.coverVideo}
          width={1600}
          height={1000}
          className="size-full object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span className="text-accent-text">{pad(index + 1)}</span>
          <span>
            {[project.year, project.category].filter(Boolean).join(" · ")}
          </span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
        <p className="text-sm text-muted">{project.outcome}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-mono text-xs uppercase tracking-[0.14em]">
          Case study
          <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
