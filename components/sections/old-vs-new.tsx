"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { ReadMore } from "@/components/ui/read-more";
import { viewportOnce } from "@/lib/motion";
import imageManifest from "@/lib/image-manifest.json";

const manifest = imageManifest as Record<string, { path: string; alt: string; credit: string }>;

export function OldVsNew() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Shift"
          title="The old way. And the PayOn way."
          subtitle="Same dinner. Two completely different experiences for your guests, your staff, and your bottom line."
        />

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-2">
          
          {/* The Old Way - Left Panel */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6 }}
            className="glass-red flex flex-col justify-between overflow-hidden group min-h-[520px]"
          >
            <div className="p-8 pb-4">
              <span className="text-xs uppercase tracking-widest font-bold text-red-400">The Old Way</span>
              <h3 className="font-heading text-h2 text-fg/80 mt-2 font-bold leading-tight">
                Paper menus. Waiter delays. Bill‑splitting math.
              </h3>
              <ReadMore
                previewText="Friction at every stage of the dining experience."
                expandedText="Guests waste 15+ minutes waiting to order, flag down staff, request the bill, and calculate shares. Table turns slow down and servers spend hours processing manual card payments rather than delivering hospitality."
                className="mt-4"
                textClassName="text-sm text-fg/70"
                buttonClassName="text-red-400 hover:text-red-300"
              />
            </div>
            
            {/* Visual - Fills most of the bottom */}
            <div className="relative h-64 w-full mt-4 overflow-hidden rounded-b-[20px] bg-red-950/20 border-t border-red-500/10" style={{ position: "relative", height: "16rem" }}>
              <Image
                src={manifest["old-way-chaos"]?.path || "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80"}
                alt={manifest["old-way-chaos"]?.alt || "Crowded restaurant chaos"}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 filter saturate-75"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 to-transparent" />
            </div>
          </motion.div>

          {/* The PayOn Way - Right Panel (Floats forward, has brand shadow glow) */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="glass-blue relative flex flex-col justify-between overflow-hidden group shadow-brand-glow lg:-translate-y-4 min-h-[520px]"
          >
            <div className="p-8 pb-4">
              <span className="text-xs uppercase tracking-widest font-bold text-brand-300">The PayOn Way</span>
              <h3 className="font-heading text-h2 text-brand mt-2 font-bold leading-tight">
                Scan. Order. Split &amp; pay in seconds.
              </h3>
              <ReadMore
                previewText="A beautifully orchestrated theater of taste, timing, and money."
                expandedText="Tables turn 20% faster, average check increases via automatic upsells, and waiters focus on delivering a premium experience. Guests split the check equally or by dish and pay directly from their phones with Apple Pay, Google Pay, or regional wallets."
                className="mt-4"
                textClassName="text-sm text-fg"
                buttonClassName="text-brand hover:text-brand-300"
              />
            </div>
            
            {/* Visual - Fills most of the bottom */}
            <div className="relative h-64 w-full mt-4 overflow-hidden rounded-b-[20px] bg-brand-950/20 border-t border-brand/20" style={{ position: "relative", height: "16rem" }}>
              <Image
                src={manifest["new-way-calm"]?.path || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"}
                alt={manifest["new-way-calm"]?.alt || "Calm modern ordering via QR"}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 to-transparent" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
