"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function LocalSubnav() {
  const [active, setActive] = useState<string>("");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sectionIds = links.map((l) => l.href.replace("#", ""));

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          // Pick the topmost visible section
          const topmost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActive(`#${topmost.target.id}`);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="sticky top-16 z-40 hidden border-b border-brand/10 bg-[var(--glass-bg)] backdrop-blur-glass backdrop-saturate-150 lg:block"
    >
      <div className="mx-auto flex h-11 max-w-7xl items-center gap-1 px-8">
        {links.map((link) => {
          const isActive = active === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors",
                isActive ? "text-brand" : "text-fg/50 hover:text-fg"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="subnav-indicator"
                  className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {link.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
