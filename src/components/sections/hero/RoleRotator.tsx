"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// Server HTML shows the first role, so the line is never empty before JS runs.
// Reduced-motion visitors keep that first role; nothing rotates.
export function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (roles.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [roles.length]);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* Screen readers get every role once instead of a changing line. */}
      <span className="sr-only">{roles.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={roles[i]}
          aria-hidden
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          className="block"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
