import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { FeatureVisual } from "@/components/shared/feature-visual";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FEATURES, FEATURE_DETAILS } from "@/lib/constants";

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const feature = FEATURES.find((f) => f.slug === slug);
  if (!feature) return {};
  return {
    title: feature.name,
    description: feature.blurb,
  };
}

export default async function FeatureDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = FEATURES.find((f) => f.slug === slug);
  const detail = FEATURE_DETAILS[slug];
  if (!feature || !detail) notFound();

  const related = FEATURES.filter((f) => f.slug !== feature.slug).slice(0, 3);

  return (
    <>
      <PageHeader eyebrow="Feature" title={feature.name} subtitle={detail.hero}>
        <div className="mx-auto max-w-sm">
          <FeatureVisual type={feature.visual} />
        </div>
        <div className="mt-8 flex justify-center">
          <Button href="/contact">Book a Demo</Button>
        </div>
      </PageHeader>

      {/* How it works — specific to this feature */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-center font-heading text-h2 text-fg">How it works</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {detail.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="glass flex h-full flex-col p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-glass bg-brand font-heading text-lg text-white shadow-brand-glow">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-heading text-h3 text-fg">{step.title}</h3>
                  <p className="mt-2 text-fg/65">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-center font-heading text-h2 text-fg">Why it matters</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {detail.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="glass flex h-full flex-col p-7">
                  <Check size={22} strokeWidth={2.5} className="text-brand-400" />
                  <p className="mt-4 font-heading text-3xl text-gradient">{b.stat}</p>
                  <h3 className="mt-2 font-heading text-h3 text-fg">{b.title}</h3>
                  <p className="mt-2 text-fg/65">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-h3 text-fg">More of the platform</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {related.map((f) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.slug}>
                  <Link
                    href={`/features/${f.slug}`}
                    className="group glass flex items-center gap-4 p-5 transition-transform hover:-translate-y-1"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-chip bg-brand/15 text-brand-400">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="flex-1 font-medium text-fg">{f.name}</span>
                    <ArrowRight
                      size={18}
                      strokeWidth={2}
                      className="text-brand-400 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
