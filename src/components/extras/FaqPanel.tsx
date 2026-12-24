"use client";

import { useId, useRef, useState } from "react";
import { HelpCircle, Search, X } from "lucide-react";
import { faq } from "@/content/faq";

// A plain searchable FAQ. Answers are written in faq.ts and shown verbatim;
// the label says so, so nobody mistakes it for a chatbot.
export function FaqPanel() {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const q = query.trim().toLowerCase();
  const items = faq
    .map((f, i) => ({ ...f, i }))
    .filter((f) => !q || `${f.question} ${f.answer}`.toLowerCase().includes(q));

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 font-mono text-xs uppercase tracking-[0.14em] shadow-lg shadow-black/20 transition-transform duration-200 hover:-translate-y-0.5"
      >
        <HelpCircle className="size-4" aria-hidden /> FAQ
      </button>

      <dialog
        ref={ref}
        aria-labelledby={`${id}-t`}
        className="m-auto mr-0 h-dvh max-h-dvh w-[min(100vw,460px)] border-l border-line bg-bg p-0 text-ink backdrop:bg-black/60 md:mr-0"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line p-6">
            <div>
              <h2 id={`${id}-t`} className="text-2xl font-bold tracking-tight">Frequently asked questions</h2>
              <p className="mt-1 text-sm text-muted">Prepared answers, written by me. Not an AI chat.</p>
            </div>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close FAQ"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line">
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <div className="p-6 pb-2">
            <label htmlFor={`${id}-q`} className="sr-only">Search questions</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <input
                id={`${id}-q`}
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions"
                className="min-h-11 w-full rounded-full border border-line bg-transparent pl-10 pr-4 text-sm placeholder:text-muted"
              />
            </div>
          </div>
          <ul className="flex-1 overflow-y-auto px-6 pb-6">
            {items.length === 0 ? <li className="py-6 text-muted">No questions match.</li> : null}
            {items.map((f) => {
              const isOpen = open === f.i;
              return (
                <li key={f.i} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a${f.i}`}
                    onClick={() => setOpen(isOpen ? null : f.i)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left font-semibold"
                  >
                    {f.question}
                    <span aria-hidden className={`text-accent-text transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <p id={`${id}-a${f.i}`} hidden={!isOpen} className="pb-5 text-muted">
                    {f.answer}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>
    </>
  );
}
