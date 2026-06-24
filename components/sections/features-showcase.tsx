"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "motion/react";
import { FEATURES } from "@/lib/constants";
import { FeatureVisual } from "@/components/shared/feature-visual";
import { SectionHeading } from "@/components/shared/section-heading";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ReadMore } from "@/components/ui/read-more";

function Card({
  feature,
  index,
  fluid = false,
}: {
  feature: (typeof FEATURES)[number];
  index: number;
  fluid?: boolean;
}) {
  const Icon = feature.icon;
  return (
    <div
      className={cn(
        "group glass flex flex-col gap-5 p-7 justify-between",
        fluid ? "w-full" : "w-[85vw] shrink-0 sm:w-[26rem] lg:w-[28rem]",
      )}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-chip bg-brand/15 text-brand-400">
            <Icon size={24} strokeWidth={2} />
          </span>
          <span className="font-heading text-sm text-fg/30 transition-colors group-hover:text-brand-400">
            0{index + 1}
          </span>
        </div>
        
        <div className="h-44 w-full flex items-center justify-center rounded-xl bg-white/5 border border-white/5 overflow-hidden">
          <FeatureVisual type={feature.visual} />
        </div>
        
        <div>
          <h3 className="font-heading text-h3 text-fg">
            {feature.name}
          </h3>
          <ReadMore
            previewText={feature.short}
            expandedText={feature.blurb}
            className="mt-3"
            textClassName="text-sm text-fg/65"
          />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
        <Link
          href={`/features/${feature.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-fg/50 group-hover:text-brand transition-colors"
        >
          <span>Explore Feature</span>
          <ArrowUpRight
            size={14}
            strokeWidth={2}
            className="text-brand-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </div>
  );
}

export function FeaturesShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: sectionRef });
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const x = useSpring(rawX, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 64));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section id="features" className="relative py-24 lg:py-0">
      <div className="lg:py-24">
        <SectionHeading
          eyebrow="Core Features"
          title="Everything a great dine-in needs, in one scan"
          subtitle="Six pieces of the PayOn platform working together — from the moment a guest sits down to the moment they walk out, paid up and happy."
        />
      </div>

      {/* Desktop: sticky horizontal scroll (the signature moment) */}
      {!reduce && (
        <div ref={sectionRef} className="relative hidden h-[320vh] lg:block">
          <div className="sticky top-0 flex h-screen items-center overflow-hidden">
            <motion.div ref={trackRef} style={{ x }} className="flex gap-6 px-8">
              {FEATURES.map((f, i) => (
                <Card key={f.slug} feature={f} index={i} />
              ))}
            </motion.div>
          </div>
        </div>
      )}

      {/* Mobile + reduced-motion: vertical stack (§16, §3) */}
      <div
        className={`mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:px-8 ${
          reduce ? "lg:grid-cols-3" : "lg:hidden"
        }`}
      >
        {FEATURES.map((f, i) => (
          <div key={f.slug} className="flex">
            <Card feature={f} index={i} fluid />
          </div>
        ))}
      </div>
    </section>
  );
}
