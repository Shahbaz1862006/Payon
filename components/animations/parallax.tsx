"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Parallax depth layer (§4.1). `speed` is the fraction of scroll travel applied as
 * vertical offset: negative moves slower (background), positive moves faster
 * (foreground). Flat for reduced-motion.
 */
export function Parallax({
  children,
  speed = -0.2,
  className,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);

  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={cn(className)}>
      {children}
    </motion.div>
  );
}
