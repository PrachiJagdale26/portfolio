"use client";

import { useEffect, useRef } from "react";

// The final number is in the server HTML. The count-up only runs for numbers
// that start off screen, so nobody sees a number drop to zero and climb back.
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || value === 0) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    // Keep as many decimals as the real value has, so 9.53 never ends on 9.5.
    const decimals = (String(value).split(".")[1] ?? "").length;
    el.textContent = (0).toFixed(decimals);
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (value * eased).toFixed(decimals);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = String(value);
    };
  }, [value]);

  return (
    <>
      <span ref={ref} className="tabular-nums">
        {value}
      </span>
      {suffix}
    </>
  );
}
