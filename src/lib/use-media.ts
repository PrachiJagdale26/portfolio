"use client";

import { useSyncExternalStore } from "react";

// Server render assumes `false`; React swaps in the real value right after
// hydration without a mismatch error.
export function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}
