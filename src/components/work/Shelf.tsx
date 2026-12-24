"use client";

import Link from "next/link";
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { pad } from "@/lib/format";
import { Cover } from "@/components/ui/Cover";

// A small fixed set keeps the shelf calm; each pair keeps its text readable.
const SPINES = [
  { bg: "var(--accent)", fg: "var(--on-accent)" },
  { bg: "#e8e4da", fg: "#14151a" },
  { bg: "#2a2c33", fg: "#f4f2ed" },
  { bg: "#c9b38a", fg: "#14151a" },
];

interface Props {
  projects: Project[];
  /** Position of each project in the full list, so numbers stay stable while filtering. */
  numbers: number[];
  selected: number;
  onSelect: (i: number) => void;
}

export function Shelf({ projects, numbers, selected, onSelect }: Props) {
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef({ x: 0, left: 0, moved: false, active: false });

  // Scroll only the shelf sideways; scrollIntoView would also move the page.
  useEffect(() => {
    const box = scroller.current;
    const li = buttons.current[selected]?.parentElement;
    if (!box || !li) return;
    const t = setTimeout(() => {
      const left = li.offsetLeft - (box.clientWidth - 300) / 2;
      box.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
    }, 60);
    return () => clearTimeout(t);
  }, [selected, reduce]);

  function move(delta: number, focus = false) {
    const next = Math.min(projects.length - 1, Math.max(0, selected + delta));
    onSelect(next);
    if (focus) buttons.current[next]?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight") { e.preventDefault(); move(1, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); move(-1, true); }
  }

  // Mouse drag scrolls the shelf; touch already scrolls natively.
  function onPointerDown(e: PointerEvent) {
    if (e.pointerType !== "mouse" || !scroller.current) return;
    drag.current = { x: e.clientX, left: scroller.current.scrollLeft, moved: false, active: true };
  }
  function onPointerMove(e: PointerEvent) {
    const d = drag.current;
    if (!d.active || !scroller.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) d.moved = true;
    scroller.current.scrollLeft = d.left - dx;
  }
  function endDrag() {
    drag.current.active = false;
  }

  const current = projects[selected];

  return (
    <div className="rounded-3xl border border-line bg-surface p-5 md:p-8">
      <div
        ref={scroller}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(e) => {
          // A drag that ends over a spine should not also select it.
          if (drag.current.moved) { e.stopPropagation(); e.preventDefault(); drag.current.moved = false; }
        }}
        className="no-scrollbar relative cursor-grab overflow-x-auto active:cursor-grabbing"
      >
        <ul
          role="list"
          aria-label="Projects on the shelf. Use left and right arrow keys to browse."
          onKeyDown={onKeyDown}
          className="flex h-[420px] w-max items-end gap-2 border-b-2 border-ink/25 px-2 pb-1"
        >
          {projects.map((p, i) => {
            const on = i === selected;
            const c = SPINES[numbers[i] % SPINES.length];
            return (
              <motion.li key={p.slug} layout={!reduce} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }} className="h-full">
                <button
                  ref={(el) => { buttons.current[i] = el; }}
                  type="button"
                  tabIndex={on ? 0 : -1}
                  aria-pressed={on}
                  aria-label={`${pad(numbers[i] + 1)}: ${p.title}${p.year ? `, ${p.year}` : ""}`}
                  onClick={() => onSelect(i)}
                  className={`relative flex h-full flex-col items-center justify-between overflow-hidden rounded-xl border border-black/10 py-4 transition-[transform] duration-200 ${
                    on ? "w-[260px] sm:w-[300px]" : "w-14 hover:-translate-y-2 sm:w-16"
                  }`}
                  style={{ background: c.bg, color: c.fg }}
                >
                  {on ? (
                    <motion.span
                      key="cover"
                      initial={reduce ? false : { rotateY: -75, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                      style={{ transformPerspective: 900, transformOrigin: "left center" }}
                      className="absolute inset-0 flex flex-col"
                    >
                      <Cover image={p.cover} video={p.coverVideo} alt="" width={600} height={840} className="h-3/5 w-full object-cover" />
                      <span className="flex flex-1 flex-col justify-between p-5 text-left">
                        <span className="font-mono text-xs opacity-80">{[pad(numbers[i] + 1), p.year].filter(Boolean).join(" · ")}</span>
                        <span className="text-xl font-bold leading-tight tracking-tight">{p.title}</span>
                      </span>
                    </motion.span>
                  ) : (
                    <>
                      <span className="font-mono text-xs">{pad(numbers[i] + 1)}</span>
                      <span className="line-clamp-1 max-h-[280px] rotate-180 text-sm font-bold tracking-tight [writing-mode:vertical-rl]">
                        {p.title}
                      </span>
                      <span className="font-mono text-[10px] opacity-75">{p.year ? String(p.year).slice(2) : ""}</span>
                    </>
                  )}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.slug}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="max-w-xl"
            aria-live="polite"
          >
            <p className="font-mono text-xs text-muted">
              {current.category} · {current.company}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">{current.title}</h3>
            <p className="mt-2 text-muted">{current.outcome}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => move(-1)} disabled={selected === 0} aria-label="Previous project"
            className="grid size-11 place-items-center rounded-full border border-line transition-opacity disabled:opacity-35">
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <button type="button" onClick={() => move(1)} disabled={selected === projects.length - 1} aria-label="Next project"
            className="grid size-11 place-items-center rounded-full border border-line transition-opacity disabled:opacity-35">
            <ArrowRight className="size-4" aria-hidden />
          </button>
          <Link href={`/work/${current.slug}/`}
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition-transform duration-200 hover:-translate-y-0.5">
            Open case study <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
