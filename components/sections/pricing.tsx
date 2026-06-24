"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { stagger, item, viewportOnce } from "@/lib/motion";

export function Pricing({ standalone = false }: { standalone?: boolean }) {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className={cn(standalone ? "pt-32" : "", "py-24")}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Plans that scale with your tables"
          subtitle="A simple platform subscription plus a small per-transaction fee. No lock-in on Starter and Pro."
        />

        {/* Monthly / Annual toggle */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <span className={cn("text-sm", !annual ? "text-fg" : "text-fg/50")}>Monthly</span>
          <button
            type="button"
            role="switch"
            aria-checked={annual}
            aria-label="Toggle annual billing"
            onClick={() => setAnnual((v) => !v)}
            className="relative h-7 w-12 rounded-full border border-brand/30 bg-brand/10 transition-colors"
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={cn(
                "absolute top-0.5 h-5 w-5 rounded-full bg-brand",
                annual ? "left-[26px]" : "left-0.5",
              )}
            />
          </button>
          <span className={cn("text-sm", annual ? "text-fg" : "text-fg/50")}>
            Annual <span className="text-brand-400">(save ~20%)</span>
          </span>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid items-stretch gap-6 lg:grid-cols-3"
        >
          {PLANS.map((plan) => {
            const price = annual ? plan.priceAnnual : plan.priceMonthly;
            return (
              <motion.div
                key={plan.name}
                variants={item}
                className={cn(
                  "glass relative flex flex-col p-8",
                  plan.highlight && "shadow-brand-glow lg:-translate-y-3",
                )}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-chip bg-brand px-3 py-1 text-xs font-medium text-white">
                    <Sparkles size={13} strokeWidth={2} /> Most Popular
                  </span>
                )}
                <h3 className="font-heading text-h3 text-fg">{plan.name}</h3>
                <p className="mt-2 text-sm text-fg/60">{plan.blurb}</p>

                <div className="mt-6 flex items-end gap-1">
                  {price === null ? (
                    <span className="font-heading text-4xl text-fg">Custom</span>
                  ) : (
                    <>
                      <span className="font-heading text-4xl text-fg">${price}</span>
                      <span className="mb-1 text-sm text-fg/55">/mo</span>
                    </>
                  )}
                </div>
                {price !== null && annual && (
                  <p className="mt-1 text-xs text-fg/45">billed annually</p>
                )}

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-fg/75">
                      <Check size={18} strokeWidth={2.5} className="mt-0.5 shrink-0 text-brand-400" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    href={plan.cta === "Contact Sales" ? "/contact" : "/contact"}
                    variant={plan.highlight ? "primary" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
