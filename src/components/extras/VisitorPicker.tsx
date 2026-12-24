"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { PERSONAS, setPersona } from "@/lib/persona";

// Native <dialog> gives focus trapping and Escape-to-close for free.
export function VisitorPicker({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="picker-title"
      className="m-auto w-[min(92vw,880px)] rounded-3xl border border-line bg-bg p-0 text-ink backdrop:bg-black/70"
    >
      <div className="p-6 md:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label text-accent-text">Optional</p>
            <h2 id="picker-title" className="headline mt-3 text-[clamp(2rem,5vw,3.5rem)]">
              Who&apos;s viewing?
            </h2>
            <p className="mt-3 text-muted">Pick one to tailor the page. You can skip this; everything stays available.</p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Skip"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line">
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {PERSONAS.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => { setPersona(p.id); ref.current?.close(); }}
                className="flex min-h-28 w-full flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-5 text-left transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="text-xl font-bold tracking-tight">{p.label}</span>
                <span className="text-sm text-muted">{p.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
