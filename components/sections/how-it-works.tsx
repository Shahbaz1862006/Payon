"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { HOW_IT_WORKS } from "@/lib/constants";
import { viewportOnce } from "@/lib/motion";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Live in three steps"
          subtitle="From printing a QR to reading your analytics — here's the whole loop."
        />

        <div className="relative mt-16">
          {/* Animated connecting line (desktop) */}
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-9 hidden h-px origin-left bg-gradient-to-r from-brand/0 via-brand/60 to-brand/0 lg:block"
          />

          <div className="grid gap-8 lg:grid-cols-3">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative"
                style={{ transformPerspective: 1000 }}
              >
                <div className="glass flex h-full flex-col p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-glass bg-brand font-heading text-lg text-white shadow-brand-glow">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-heading text-h3 text-fg">{step.title}</h3>
                  <p className="mt-2 text-fg/65">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
