"use client";

import { useEffect, useState } from "react";

interface RailItem {
  id: string;
  label: string;
}

export function SectionRail({ items }: { items: RailItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    // A thin band across the middle of the viewport decides which section is current.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  function go(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav aria-label="Sections" className="fixed right-2 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
      <ul className="flex flex-col items-end">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(item.id)}
                aria-label={`Go to ${item.label}`}
                aria-current={on ? "true" : undefined}
                className="group flex h-9 w-11 items-center justify-end"
              >
                <span
                  className={`block h-0.5 w-8 origin-right rounded-full transition-[transform,opacity] duration-300 ease-out-soft ${
                    on ? "scale-x-100 bg-ink opacity-100" : "scale-x-50 bg-ink opacity-35 group-hover:opacity-70"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
