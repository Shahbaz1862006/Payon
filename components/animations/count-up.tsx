"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Counts a numeric value up when it scrolls into view (§13). Non-numeric values
 * (e.g. "20%+", "Real-time") are rendered verbatim. Fires once.
 */
export function CountUp({
  value,
  duration = 1.4,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  const numeric = match ? Number(match[2].replace(/,/g, "")) : null;
  const prefix = match?.[1] ?? "";
  const suffix = match?.[3] ?? "";

  useEffect(() => {
    if (numeric === null) return;
    if (reduce || !inView) {
      if (inView) setDisplay(value);
      else setDisplay(`${prefix}0${suffix}`);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(numeric * eased);
      setDisplay(`${prefix}${current.toLocaleString()}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, numeric, prefix, suffix, value, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {numeric === null ? value : display}
    </span>
  );
}
