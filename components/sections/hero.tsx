"use client";

import { motion } from "motion/react";
import { Play } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { GradientOrbs } from "@/components/shared/gradient-orbs";
import { PhoneMockup } from "@/components/mockups/phone-mockup";
import { Float } from "@/components/animations/float";
import { CountUp } from "@/components/animations/count-up";
import { SMOOTH } from "@/lib/motion";
import imageManifest from "@/lib/image-manifest.json";

const manifest = imageManifest as Record<string, { path: string; alt: string; credit: string }>;

const callouts = [
  { label: "Order Placed ✓", sub: "Sent to kitchen", pos: "left-0 top-16 -translate-x-1/4", delay: 0.9 },
  { label: "Bill Split 4 ways", sub: "Everyone pays their share", pos: "right-0 top-1/3 translate-x-1/4", delay: 1.1 },
  { label: "AED 70 received", sub: "Apple Pay · Instant", pos: "left-4 bottom-20", delay: 1.3 },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      {/* Parallax background — real restaurant interior photo */}
      <div className="absolute inset-0 z-0" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
        <Image
          src={manifest["hero-restaurant"]?.path || "/images/hero-restaurant.jpg"}
          alt={manifest["hero-restaurant"]?.alt || "Sophisticated restaurant interior"}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          unoptimized
        />
        {/* Dark gradient overlay to ensure text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40 dark:from-ink/95 dark:via-ink/80 dark:to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/30" />
      </div>

      <GradientOrbs />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Copy */}
        <div className="text-center lg:text-left">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: SMOOTH, delay: 0.05 }}
          >
            <span className="inline-block rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-300 backdrop-blur-sm">
              Restaurant Tech · Middle East · Turkey · South Asia
            </span>
          </motion.div>

          {/* Main Headline - line by line reveal */}
          <motion.h1
            className="font-heading text-display text-[#F0F6FF] mt-6 leading-tight"
          >
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: SMOOTH, delay: 0.15 }}
            >
              Scan. Order.{" "}
              <span className="text-gradient">Pay.</span>
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: SMOOTH, delay: 0.23 }}
            >
              Like Magic.
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: SMOOTH, delay: 0.35 }}
            className="mx-auto mt-6 max-w-xl text-lead text-[#F0F6FF]/75 lg:mx-0"
          >
            PayOn turns restaurant tables into live social hubs — QR ordering, split bills, and
            seamless payments, all in one scan. No app needed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.5 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button href="/contact">Book a Demo</Button>
            <Button href="#how-it-works" variant="outline">
              <Play size={18} strokeWidth={2} />
              Watch How It Works
            </Button>
          </motion.div>

          {/* Mega stat — one big number */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-14 border-t border-white/10 pt-10"
          >
            <p className="font-heading text-[clamp(4rem,11vw,7rem)] leading-none text-gradient font-bold tracking-tighter">
              50K+
            </p>
            <p className="mt-2 text-sm font-medium uppercase tracking-widest text-[#F0F6FF]/55">
              Orders processed across our restaurants, every day
            </p>
          </motion.div>
        </div>

        {/* Phone mockup + floating callouts */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: SMOOTH, delay: 0.4 }}
          className="relative mx-auto flex w-full max-w-sm justify-center"
        >
          <Float amplitude={12} duration={4}>
            <PhoneMockup />
          </Float>

          {callouts.map((c) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: c.delay, type: "spring", stiffness: 260, damping: 18 }}
              className={`absolute ${c.pos} hidden sm:block`}
            >
              <Float amplitude={6} duration={3.4} rotate={2}>
                <div className="glass px-3.5 py-2.5 backdrop-blur-md">
                  <p className="text-xs font-semibold text-[#F0F6FF]">{c.label}</p>
                  <p className="text-[10px] text-[#F0F6FF]/60">{c.sub}</p>
                </div>
              </Float>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
