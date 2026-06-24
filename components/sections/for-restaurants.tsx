"use client";

import { motion } from "motion/react";
import { TrendingUp, Users, LineChart } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { TiltCard } from "@/components/animations/tilt-card";
import { CountUp } from "@/components/animations/count-up";
import { RESTAURANT_VALUE } from "@/lib/constants";
import { stagger, item, viewportOnce } from "@/lib/motion";

const icons = [TrendingUp, Users, LineChart];

export function ForRestaurants() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="For Restaurants"
          title="Built for your bottom line"
          subtitle="PayOn isn't a payment processor bolted onto dinner. It's the end-to-end dine-in workflow — and it shows up in the numbers."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 flex flex-col gap-8"
        >
          {RESTAURANT_VALUE.map((card, i) => {
            const Icon = icons[i];
            return (
              <motion.div key={card.title} variants={item} className="w-full">
                <TiltCard className="w-full" max={6}>
                  <div className="glass p-8 md:p-12 lg:p-14 grid gap-8 items-center lg:grid-cols-[1fr_1.5fr]">
                    
                    {/* Left side: Mega Stat Numeral */}
                    <div className="flex flex-col justify-center">
                      <p className="font-heading text-[clamp(3.5rem,10vw,8rem)] text-gradient font-bold leading-none tracking-tighter">
                        <CountUp value={card.stat} />
                      </p>
                    </div>
                    
                    {/* Right side: Icon, Title, and Description */}
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-chip bg-brand/15 text-brand">
                          <Icon size={20} strokeWidth={2.5} />
                        </span>
                        <h3 className="font-heading text-h2 text-fg font-bold tracking-tight">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-lead text-fg/65 leading-relaxed">
                        {card.body}
                      </p>
                    </div>

                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
