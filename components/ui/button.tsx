"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-glass font-body font-medium transition-[transform,filter,background-color,color] duration-200 ease-smooth focus-visible:outline-2 disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-glass hover:brightness-110",
  ghost: "text-fg hover:bg-brand/10",
  outline: "border border-brand/40 text-fg hover:bg-brand/10",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

const MotionLink = motion.create(Link);

export function Button({
  children,
  variant = "primary",
  size = "lg",
  className,
  href,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
}: CommonProps & {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  "aria-label"?: string;
}) {
  const cls = cn(base, sizes[size], variants[variant], className);
  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring" as const, stiffness: 400, damping: 22 },
  };

  if (href) {
    return (
      <MotionLink href={href} className={cls} aria-label={ariaLabel} {...motionProps}>
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={cls} aria-label={ariaLabel} {...motionProps}>
      {children}
    </motion.button>
  );
}
