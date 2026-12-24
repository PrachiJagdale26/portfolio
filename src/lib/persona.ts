"use client";

import { useSyncExternalStore } from "react";
import type { PersonaId } from "@/content/types";

// The visitor choice lives in localStorage; a tiny external store lets the
// hero and the picker share it without wrapping the app in a provider.
export const PERSONA_KEY = "visitor";
const EVENT = "persona-change";

export const PERSONAS: { id: PersonaId; label: string; hint: string }[] = [
  { id: "recruiter", label: "Recruiter", hint: "Resume, availability, the short version" },
  { id: "manager", label: "Hiring manager", hint: "Experience, judgement and how I work" },
  { id: "engineer", label: "Engineer", hint: "Projects, code and the technical detail" },
  { id: "browsing", label: "Just browsing", hint: "Show me everything" },
];

function read(): PersonaId | null {
  try {
    const v = localStorage.getItem(PERSONA_KEY);
    return PERSONAS.some((p) => p.id === v) ? (v as PersonaId) : null;
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function setPersona(id: PersonaId) {
  try {
    localStorage.setItem(PERSONA_KEY, id);
  } catch {
    /* private mode: the choice just won't persist */
  }
  document.documentElement.dataset.persona = id;
  window.dispatchEvent(new Event(EVENT));
}

export function usePersona(): PersonaId | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
