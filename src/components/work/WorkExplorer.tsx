"use client";

import { useId, useMemo, useState } from "react";
import { LayoutGrid, Library, Search } from "lucide-react";
import type { Project } from "@/content/types";
import { useMedia } from "@/lib/use-media";
import { ProjectCard } from "./ProjectCard";
import { Shelf } from "./Shelf";

type View = "shelf" | "grid";

const field =
  "min-h-11 rounded-full border border-line bg-transparent px-4 text-sm text-ink placeholder:text-muted focus:border-ink/40";

export function WorkExplorer({ projects }: { projects: Project[] }) {
  const ids = useId();
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("all");
  const [category, setCategory] = useState("all");
  const [choice, setChoice] = useState<View | null>(null);
  const [selected, setSelected] = useState(0);
  const wide = useMedia("(min-width: 768px)");

  const shelfByDefault = projects.length >= 6;
  // Until the visitor picks, CSS decides (shelf on wide screens), so the
  // server HTML already matches what the device should show.
  const view: View | "auto" = choice ?? (shelfByDefault ? "auto" : "grid");
  const effective: View = view === "auto" ? (wide ? "shelf" : "grid") : view;

  const companies = useMemo(() => [...new Set(projects.map((p) => p.company))], [projects]);
  const categories = useMemo(() => [...new Set(projects.map((p) => p.category))], [projects]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .map((p, i) => ({ p, n: i }))
      .filter(({ p }) => company === "all" || p.company === company)
      .filter(({ p }) =>
        !q || [p.title, p.summary, p.category, p.company, ...p.stack].join(" ").toLowerCase().includes(q),
      );
  }, [projects, query, company]);

  const shown = matches.filter(({ p }) => category === "all" || p.category === category);
  const countFor = (c: string) => (c === "all" ? matches.length : matches.filter(({ p }) => p.category === c).length);
  const sel = Math.min(selected, Math.max(shown.length - 1, 0));

  function clear() {
    setQuery("");
    setCompany("all");
    setCategory("all");
  }

  const chip = (value: string, label: string) => {
    const on = category === value;
    return (
      <button
        key={value}
        type="button"
        aria-pressed={on}
        onClick={() => { setCategory(value); setSelected(0); }}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-mono text-xs uppercase tracking-[0.12em] transition-opacity duration-200 ${
          on ? "border-ink bg-ink text-bg" : "border-line text-muted hover:text-ink"
        }`}
      >
        {label} <span className="opacity-60">{countFor(value)}</span>
      </button>
    );
  };

  const grid = (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {shown.map(({ p, n }) => (
        <li key={p.slug}>
          <ProjectCard project={p} index={n} />
        </li>
      ))}
    </ul>
  );
  const shelf = (
    <Shelf projects={shown.map((s) => s.p)} numbers={shown.map((s) => s.n)} selected={sel} onSelect={setSelected} />
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
        <label htmlFor={`${ids}-q`} className="sr-only">Search projects</label>
        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id={`${ids}-q`}
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
            placeholder="Search projects"
            className={`${field} w-full pl-10`}
          />
        </div>
        <label htmlFor={`${ids}-c`} className="sr-only">Filter by company</label>
        <select
          id={`${ids}-c`}
          value={company}
          onChange={(e) => { setCompany(e.target.value); setSelected(0); }}
          className={`${field} bg-bg md:w-56`}
        >
          <option value="all">All companies</option>
          {companies.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div role="group" aria-label="Layout" className="flex gap-1 rounded-full border border-line p-1 md:ml-auto">
          {(["shelf", "grid"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={effective === v}
              onClick={() => setChoice(v)}
              className={`inline-flex h-10 items-center gap-2 rounded-full px-4 font-mono text-xs uppercase tracking-[0.12em] transition-opacity duration-200 ${
                effective === v ? "bg-ink text-bg" : "text-muted hover:text-ink"
              }`}
            >
              {v === "shelf" ? <Library className="size-4" aria-hidden /> : <LayoutGrid className="size-4" aria-hidden />}
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-2">
        {chip("all", "All")}
        {categories.map((c) => chip(c, c))}
        <p className="ml-auto font-mono text-xs text-muted" aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {shown.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-line px-6 py-20 text-center">
          <p className="text-xl font-bold">No projects match those filters.</p>
          <p className="text-muted">Try a different word or clear the filters.</p>
          <button type="button" onClick={clear}
            className="min-h-11 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent">
            Clear filters
          </button>
        </div>
      ) : view === "auto" ? (
        <>
          <div className="hidden md:block">{shelf}</div>
          <div className="md:hidden">{grid}</div>
        </>
      ) : view === "shelf" ? (
        shelf
      ) : (
        grid
      )}
    </div>
  );
}
