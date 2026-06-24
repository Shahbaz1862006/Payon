"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BarChart3, Heart, Puzzle } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { TiltCard } from "@/components/animations/tilt-card";
import imageManifest from "@/lib/image-manifest.json";

const manifest = imageManifest as Record<string, { path: string; alt: string; credit: string }>;

const cards = [
  {
    headline: "Merchant Dashboard",
    line: "Real-time tables, revenue, and top dishes — your floor at a glance.",
    href: "/features/analytics",
    Icon: BarChart3,
    imgSlug: "hero-restaurant",
    colorClass: "from-brand/40 to-brand/10",
  },
  {
    headline: "Loyalty & CRM",
    line: "Reward repeat diners. Build lifetime value. Run targeted campaigns.",
    href: "/features/loyalty",
    Icon: Heart,
    imgSlug: "new-way-calm",
    colorClass: "from-brand/30 to-brand/5",
  },
  {
    headline: "Integrations",
    line: "Visa, Apple Pay, Oracle Micros, and more. PayOn works where you work.",
    href: "/features",
    Icon: Puzzle,
    imgSlug: "feature-qr-scan",
    colorClass: "from-brand/35 to-brand/8",
  },
];

export function ClosingRow() {
  return (
    <section className="py-24 border-t border-brand/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-fg/50 mb-8">
            More for your restaurant
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => {
            const img = manifest[card.imgSlug];
            return (
              <Reveal key={card.href} delay={i * 0.08}>
                <TiltCard max={6}>
                  <Link
                    href={card.href}
                    className="group glass flex flex-col overflow-hidden transition-transform hover:-translate-y-1"
                  >
                    {/* Image */}
                    <div
                      className={`relative h-48 w-full overflow-hidden bg-gradient-to-br ${card.colorClass}`}
                      style={{ position: "relative", height: "12rem" }}
                    >
                      {img && (
                        <Image
                          src={img.path}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                          unoptimized
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <span className="grid h-9 w-9 place-items-center rounded-chip bg-white/10 backdrop-blur-sm border border-white/20 text-white">
                          <card.Icon size={18} strokeWidth={2} />
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-heading text-h3 text-fg font-bold">{card.headline}</h3>
                        <p className="mt-2 text-sm text-fg/65 leading-relaxed">{card.line}</p>
                      </div>
                      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-brand-400 group-hover:text-brand transition-colors">
                        <span>Learn more</span>
                        <ArrowRight
                          size={14}
                          strokeWidth={2.5}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
