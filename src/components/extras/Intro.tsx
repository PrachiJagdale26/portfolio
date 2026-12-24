"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { profile } from "@/content/profile";

const TOTAL_MS = 2600;

// Kinetic type: each role slides in from alternating sides, then the whole
// screen fades away. Kept under three seconds and always skippable.
export function Intro({ onDone }: { onDone: () => void }) {
  const words = [...profile.roles.slice(0, 3), `${profile.firstName}.`];

  useEffect(() => {
    const t = setTimeout(onDone, TOTAL_MS);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onDone(); };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onDone]);

  return (
    <motion.div
      role="dialog"
      aria-label="Intro"
      className="fixed inset-0 z-[60] flex flex-col justify-center overflow-hidden bg-bg px-[clamp(18px,6vw,96px)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
    >
      <div className="flex flex-col gap-2">
        {words.map((w, i) => (
          <motion.p
            key={i}
            className={`font-display text-[clamp(2.5rem,10vw,9rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.05em] ${
              i === words.length - 1 ? "font-serif normal-case italic text-accent-text" : ""
            } ${i % 2 ? "self-end text-right" : ""}`}
            initial={{ x: i % 2 ? "60vw" : "-60vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.32, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {w}
          </motion.p>
        ))}
      </div>
      <button
        type="button"
        onClick={onDone}
        autoFocus
        className="label absolute bottom-8 right-[clamp(18px,6vw,96px)] min-h-11 rounded-full border border-line px-5"
      >
        Skip intro
      </button>
    </motion.div>
  );
}
