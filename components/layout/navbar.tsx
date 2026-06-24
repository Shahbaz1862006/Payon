"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-smooth",
        scrolled
          ? "border-b border-[rgba(64,137,234,0.2)] bg-[#0E142C]/90 backdrop-blur-glass backdrop-saturate-150 shadow-[0_1px_24px_rgba(0,0,0,0.35)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="font-heading text-2xl tracking-tight text-brand" aria-label="PayOn home">
          PayOn
        </Link>

        {/* Center links (desktop) */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-glass px-3 py-2 text-sm transition-colors after:absolute after:bottom-1 after:left-3 after:h-px after:w-0 after:bg-brand after:transition-all hover:text-[#F0F6FF] hover:after:w-[calc(100%-1.5rem)]",
                pathname === link.href ? "text-[#F0F6FF] after:w-[calc(100%-1.5rem)]" : "text-[#F0F6FF]/70",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button href="/contact" size="md">
              Book Demo
            </Button>
          </div>
          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-glass border border-brand/20 text-[#F0F6FF] lg:hidden"
          >
            {mobileOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-16 z-40 bg-[#0E142C]/98 backdrop-blur-glass backdrop-saturate-150 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: reduce ? 0 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, ease: "easeOut" }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "block border-b border-brand/10 py-4 font-heading text-2xl text-[#F0F6FF] transition-colors hover:text-brand",
                      pathname === link.href && "text-brand",
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: reduce ? 0 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * NAV_LINKS.length + 0.05 }}
                className="mt-6"
              >
                <Button href="/contact" className="w-full" aria-label={`Book a demo with ${SITE.name}`}>
                  Book a Demo
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
