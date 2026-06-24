"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReadMoreProps {
  previewText: string;
  expandedText: string;
  className?: string;
  buttonClassName?: string;
  textClassName?: string;
}

export function ReadMore({
  previewText,
  expandedText,
  className,
  buttonClassName,
  textClassName,
}: ReadMoreProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className={cn("text-base leading-relaxed text-fg/75", textClassName)}>
        {previewText}
      </p>
      
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: {
                height: { type: "spring", stiffness: 300, damping: 25 },
                opacity: { duration: 0.25, ease: "easeInOut" },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                height: { type: "spring", stiffness: 300, damping: 25 },
                opacity: { duration: 0.15, ease: "easeInOut" },
              },
            }}
            className="overflow-hidden"
          >
            <p className={cn("text-base leading-relaxed text-fg/75 pb-2", textClassName)}>
              {expandedText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        className={cn(
          "inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand transition-colors hover:text-brand/80 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
          buttonClassName
        )}
      >
        <span>{isExpanded ? "Read less" : "Read more"}</span>
        <ChevronDown
          size={16}
          strokeWidth={2.5}
          className={cn("transition-transform duration-300", isExpanded && "rotate-180")}
        />
      </button>
    </div>
  );
}
