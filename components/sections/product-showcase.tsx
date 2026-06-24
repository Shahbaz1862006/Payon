"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { PhoneMockup } from "@/components/mockups/phone-mockup";
import { DashboardMockup } from "@/components/mockups/dashboard-mockup";
import { Float } from "@/components/animations/float";
import { Badge } from "@/components/ui/badge";

const callouts = ["Real-time orders", "Instant notifications", "Live table view"];

export function ProductShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -12]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-28 text-[#F0F6FF]">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[140px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 flex justify-center">
            <Badge>One platform, two views</Badge>
          </div>
          <h2 className="font-heading text-h2">Your guests order. You run the floor.</h2>
          <p className="mt-4 text-lead text-[#F0F6FF]/65">
            The diner's phone and your merchant dashboard, working in perfect sync — every order,
            payment and table in real time.
          </p>
        </div>

        <motion.div
          style={reduce ? undefined : { rotateY: rotate, transformPerspective: 1200 }}
          className="preserve-3d relative mx-auto mt-16 flex max-w-4xl flex-col items-center justify-center gap-10 lg:flex-row lg:gap-16"
        >
          <Float amplitude={10} duration={4}>
            <PhoneMockup />
          </Float>
          <Float amplitude={8} duration={4.6} delay={0.4}>
            <DashboardMockup />
          </Float>

          {callouts.map((c, i) => (
            <div
              key={c}
              className="absolute hidden xl:block"
              style={{ top: `${15 + i * 30}%`, left: i % 2 === 0 ? "-6%" : "auto", right: i % 2 ? "-6%" : "auto" }}
            >
              <Float amplitude={5} duration={3.2} rotate={2}>
                <span className="glass px-3.5 py-2 text-xs font-medium text-fg">{c}</span>
              </Float>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
