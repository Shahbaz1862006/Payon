import type { Variants } from "motion/react";

/** Shared easing from the brief (§4.3). */
export const SMOOTH = [0.25, 0.46, 0.45, 0.94] as const;

/** Standard scroll-driven reveal used on every section (§4.3). */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: SMOOTH },
  },
};

/** Container that staggers its children in (cards 0.1s apart). */
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

/** Child item for staggered grids. */
export const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: SMOOTH } },
};

/** Sections that "zoom in from depth" between major blocks (§4.6). */
export const zoomFromDepth: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 40 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: SMOOTH } },
};

/** Common viewport config so reveals fire once, slightly before fully in view. */
export const viewportOnce = { once: true, amount: 0.25 } as const;
