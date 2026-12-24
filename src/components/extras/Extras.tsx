"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { site } from "@/content/site";
import { PERSONA_KEY } from "@/lib/persona";
import { Intro } from "./Intro";
import { VisitorPicker } from "./VisitorPicker";
import { FaqPanel } from "./FaqPanel";

const INTRO_KEY = "intro-seen";
const PICKER_KEY = "picker-dismissed";

function storage(kind: "local" | "session", key: string, value?: string) {
  try {
    const s = kind === "local" ? localStorage : sessionStorage;
    if (value !== undefined) s.setItem(key, value);
    return s.getItem(key);
  } catch {
    return null;
  }
}

// Orchestrates the optional first-visit screens: intro first, then the picker.
export function Extras() {
  const { intro, visitorPicker, faq } = site.features;
  const [stage, setStage] = useState<"idle" | "intro" | "picker">("idle");

  const afterIntro = useCallback(() => {
    storage("session", INTRO_KEY, "1");
    document.documentElement.removeAttribute("data-intro");
    const needsPicker = visitorPicker && !storage("local", PERSONA_KEY) && !storage("session", PICKER_KEY);
    setStage(needsPicker ? "picker" : "idle");
  }, [visitorPicker]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const playIntro = intro && !reduce && !storage("session", INTRO_KEY);
    // Deferred so the first paint (and its server HTML) stays untouched.
    const t = setTimeout(() => (playIntro ? setStage("intro") : afterIntro()), 0);
    const replay = () => { if (!reduce) setStage("intro"); };
    window.addEventListener("intro:play", replay);
    return () => {
      clearTimeout(t);
      window.removeEventListener("intro:play", replay);
    };
  }, [intro, afterIntro]);

  return (
    <>
      <AnimatePresence>{stage === "intro" ? <Intro key="intro" onDone={afterIntro} /> : null}</AnimatePresence>
      {stage === "picker" ? (
        <VisitorPicker
          onClose={() => {
            storage("session", PICKER_KEY, "1");
            setStage("idle");
          }}
        />
      ) : null}
      {faq ? <FaqPanel /> : null}
    </>
  );
}
