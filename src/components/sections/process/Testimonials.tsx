"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Testimonial } from "@/content/types";
import { initials } from "@/lib/format";
import { Img } from "@/components/ui/Img";
import { SmartLink } from "@/components/ui/SmartLink";

const DURATION = 7000;

export function Testimonials({ items }: { items: Testimonial[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const auto = !reduce && !paused && items.length > 1;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), DURATION);
    return () => clearTimeout(t);
  }, [auto, i, items.length]);

  const t = items[i];
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);

  return (
    <figure
      className="rounded-3xl border border-line bg-surface p-6 md:p-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={i}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          aria-live={auto ? "off" : "polite"}
        >
          <blockquote className="font-serif text-[clamp(1.5rem,3.2vw,2.75rem)] leading-[1.15] tracking-[-0.01em]">
            “{t.quote}
            {t.quoteEmphasis ? <> <em className="text-muted">{t.quoteEmphasis}</em></> : null}”
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            {t.photo ? (
              <Img src={t.photo} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
            ) : (
              <span aria-hidden className="grid size-14 place-items-center rounded-full bg-accent font-mono text-sm uppercase text-on-accent">
                {initials(t.name)}
              </span>
            )}
            <span>
              <span className="block font-bold">
                {t.url ? <SmartLink href={t.url} inactiveClassName="">{t.name}</SmartLink> : t.name}
              </span>
              <span className="block text-sm text-muted">
                {t.role}, {t.company}
              </span>
            </span>
          </figcaption>
        </motion.div>
      </AnimatePresence>

      {items.length > 1 ? (
        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center">
          <div role="group" aria-label="Choose testimonial" className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
            {items.map((item, n) => (
              <button
                key={n}
                type="button"
                aria-pressed={n === i}
                onClick={() => setI(n)}
                className="flex min-h-11 flex-col justify-center gap-2 text-left"
              >
                <span className={`truncate font-mono text-xs ${n === i ? "text-ink" : "text-muted"}`}>{item.name}</span>
                <span className="relative block h-0.5 overflow-hidden rounded-full bg-line">
                  {n === i ? (
                    <span
                      key={`${i}-${auto}`}
                      className="absolute inset-0 origin-left bg-accent"
                      style={
                        auto
                          ? { animation: `progress ${DURATION}ms linear forwards` }
                          : { transform: "scaleX(1)" }
                      }
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial"
              className="grid size-11 place-items-center rounded-full border border-line">
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial"
              className="grid size-11 place-items-center rounded-full border border-line">
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      ) : null}
    </figure>
  );
}
