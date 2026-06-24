"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { reveal, zoomFromDepth, viewportOnce } from "@/lib/motion";

type Preset = "reveal" | "zoom";

const presets: Record<Preset, Variants> = {
  reveal,
  zoom: zoomFromDepth,
};

/**
 * Scroll-triggered reveal wrapper (§4.3). Respects prefers-reduced-motion via the
 * global CSS rule that collapses animation/transition durations — and motion's own
 * reduced-motion handling keeps transforms from being jarring.
 */
export function Reveal({
  children,
  preset = "reveal",
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  preset?: Preset;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={presets[preset]}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}
