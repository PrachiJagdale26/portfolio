"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { Job } from "@/content/types";
import { formatRange, pad, toYearFraction } from "@/lib/format";
import { Tag } from "@/components/ui/Tag";
import { SmartLink } from "@/components/ui/SmartLink";

interface Props {
  jobs: Job[];
  /** Passed from the server so the timeline renders identically on both sides. */
  nowIso: string;
}

function DotTrack({ jobs, active, now }: { jobs: Job[]; active: number; now: Date }) {
  const startYear = Math.min(...jobs.map((j) => toYearFraction(j.start, now)));
  const endYear = toYearFraction("present", now);
  const span = Math.max(endYear - startYear, 1);
  const pos = (j: Job) => ((toYearFraction(j.start, now) - startYear) / span) * 100;

  return (
    <div aria-hidden className="mb-8">
      <div className="relative h-3">
        <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
        {jobs.map((j, i) => (
          <span
            key={i}
            className={`absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 ${
              i === active ? "scale-150 bg-accent" : "bg-muted/60"
            }`}
            style={{ left: `${pos(j)}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-muted">
        <span>{Math.floor(startYear)}</span>
        <span>Now</span>
      </div>
    </div>
  );
}

function Detail({ job, index, total }: { job: Job; index: number; total: number }) {
  return (
    <>
      <p className="flex justify-between gap-4 font-mono text-xs text-accent-text">
        <span>{formatRange(job.start, job.end)}</span>
        <span className="text-muted">
          {pad(index + 1)} of {pad(total)}
        </span>
      </p>
      <h3 className="mt-4 text-2xl font-bold tracking-tight">
        <SmartLink href={job.url} inactiveClassName="" className="hover:opacity-70">
          {job.company}
        </SmartLink>
      </h3>
      <p className="text-muted">
        {job.role}
        {job.location ? ` · ${job.location}` : ""}
      </p>
      <p className="mt-5 font-serif text-xl italic">{job.theme}</p>
      <p className="mt-4 text-muted">{job.description}</p>
      {job.highlights.length > 0 ? (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted">
          {job.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-2">
        {job.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </>
  );
}

export function ExperienceExplorer({ jobs, nowIso }: Props) {
  const now = new Date(nowIso);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });

  // On desktop the row crossing the middle of the screen becomes active.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !matchMedia("(min-width: 1024px)").matches) return;
    const rows = Array.from(list.querySelectorAll<HTMLElement>("[data-row]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.row));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.85fr)] lg:gap-16">
      <div className="relative pl-6">
        <div className="absolute inset-y-0 left-0 w-px bg-line" aria-hidden />
        <motion.div
          aria-hidden
          className="absolute inset-y-0 left-0 w-px origin-top bg-accent"
          style={{ scaleY: scrollYProgress }}
        />
        <ol ref={listRef}>
          {jobs.map((job, i) => {
            const isOpen = open === i;
            return (
              <li key={i} data-row={i} className="border-b border-line first:border-t">
                <button
                  type="button"
                  onClick={() => {
                    setActive(i);
                    setOpen(isOpen ? null : i);
                  }}
                  onFocus={() => setActive(i)}
                  aria-expanded={isOpen}
                  aria-controls={`job-${i}`}
                  className={`group flex w-full items-start justify-between gap-4 py-6 text-left transition-opacity duration-200 lg:cursor-default ${
                    active === i ? "lg:opacity-100" : "lg:opacity-55 lg:hover:opacity-85"
                  }`}
                >
                  <span className="flex flex-col gap-1.5">
                    <span className="font-mono text-xs text-accent-text">{formatRange(job.start, job.end)}</span>
                    <span className="text-xl font-bold tracking-tight md:text-2xl">
                      {job.company} <span className="font-normal text-muted">·</span> {job.role}
                    </span>
                    <span className="text-sm text-muted">{job.projects.join(" · ")}</span>
                  </span>
                  <ChevronDown
                    aria-hidden
                    className={`mt-1 size-5 shrink-0 text-muted transition-transform duration-200 lg:hidden ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {/* Mobile accordion; desktop uses the sticky card instead. */}
                <div id={`job-${i}`} hidden={!isOpen} className="pb-8 lg:hidden">
                  <Detail job={job} index={i} total={jobs.length} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <aside className="hidden lg:block" aria-label="Selected role">
        <div className="sticky top-28 rounded-3xl border border-line bg-surface p-8" aria-live="polite">
          <DotTrack jobs={jobs} active={active} now={now} />
          <Detail job={jobs[active]} index={active} total={jobs.length} />
        </div>
      </aside>
    </div>
  );
}
