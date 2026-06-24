"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { TiltCard } from "@/components/animations/tilt-card";
import { Reveal } from "@/components/animations/reveal";
import { TESTIMONIALS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import imageManifest from "@/lib/image-manifest.json";

const manifest = imageManifest as Record<string, { path: string; alt: string; credit: string }>;

const testimonialImageSlugs = [
  "testimonial-owner-1",
  "testimonial-owner-2",
  "testimonial-owner-3",
  "testimonial-owner-1", // cycle back for 4th
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Loved by operators"
          title="From Dubai to Istanbul to Mumbai"
          subtitle="Restaurateurs who put their tables on PayOn — in their own words."
        />
      </div>

      <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 sm:px-6 lg:px-8">
        {TESTIMONIALS.map((t, i) => {
          const imgSlug = testimonialImageSlugs[i];
          const img = manifest[imgSlug];

          return (
            <Reveal key={t.name} delay={i * 0.08}>
              <TiltCard max={5}>
                <figure
                  className={cn(
                    "glass flex w-[85vw] shrink-0 snap-center flex-col overflow-hidden sm:w-[28rem]",
                    i % 2 === 1 ? "sm:translate-y-4" : "sm:-translate-y-2",
                  )}
                >
                  {/* Portrait photo */}
                  <div className="relative h-52 w-full overflow-hidden" style={{ position: "relative", height: "13rem" }}>
                    {img ? (
                      <Image
                        src={img.path}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 85vw, 448px"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        unoptimized
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-brand/20 to-brand/5 flex items-center justify-center">
                        <span className="font-heading text-4xl text-brand/40">{initials(t.name)}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex gap-0.5 text-brand-400" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <Star key={s} size={15} strokeWidth={2} className="fill-brand-400" />
                      ))}
                    </div>
                    <blockquote className="mt-4 flex-1 text-fg/80 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                      <span
                        className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-700 font-heading text-sm text-white font-bold"
                        aria-hidden
                      >
                        {initials(t.name)}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-fg">{t.name}</span>
                        <span className="block text-xs text-fg/55">
                          {t.role} · {t.city}
                        </span>
                      </span>
                    </figcaption>
                  </div>
                </figure>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
