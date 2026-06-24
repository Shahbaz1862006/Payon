"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { INTEGRATIONS } from "@/lib/constants";
import { stagger, item, viewportOnce } from "@/lib/motion";

export function Integrations() {
  return (
    <section id="integrations" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Integrations"
          title="Plays nicely with your stack"
          subtitle="From global card networks to regional gateways and your existing POS — PayOn connects to the tools you already run."
        />

        <div className="mt-14 space-y-10">
          {INTEGRATIONS.map((group) => (
            <div key={group.category}>
              <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-fg/50">
                {group.category}
              </h3>
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
              >
                {group.items.map((name) => (
                  <motion.div
                    key={name}
                    variants={item}
                    whileHover={{ y: -6, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="glass grid place-items-center px-4 py-6 text-center font-heading text-base text-fg/75"
                  >
                    {name}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
