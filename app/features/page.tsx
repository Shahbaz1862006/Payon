import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { FeatureVisual } from "@/components/shared/feature-visual";
import { Reveal } from "@/components/animations/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FEATURES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Features",
  description:
    "The full PayOn platform — QR ordering, smart bill splitting, waiter requests, multi-currency payments, merchant analytics, and loyalty.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The platform"
        title="One QR. The whole dine-in workflow."
        subtitle="Ordering, splitting, table management, payments and loyalty — built specifically for hospitality, not bolted together from generic tools."
      />

      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.slug} delay={i * 0.05}>
                <Link
                  href={`/features/${f.slug}`}
                  className="group glass flex h-full flex-col gap-5 p-7 transition-transform hover:-translate-y-1"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-chip bg-brand/15 text-brand-400">
                    <Icon size={24} strokeWidth={2} />
                  </span>
                  <FeatureVisual type={f.visual} />
                  <div className="flex-1">
                    <h2 className="flex items-center gap-2 font-heading text-h3 text-fg">
                      {f.name}
                      <ArrowUpRight
                        size={18}
                        strokeWidth={2}
                        className="text-brand-400 opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </h2>
                    <p className="mt-2 text-fg/65">{f.short}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
