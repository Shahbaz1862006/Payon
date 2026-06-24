import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { GradientOrbs } from "@/components/shared/gradient-orbs";
import { Reveal } from "@/components/animations/reveal";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-12 pt-32">
      <GradientOrbs />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          {eyebrow && (
            <div className="mb-4 flex justify-center">
              <Badge>{eyebrow}</Badge>
            </div>
          )}
          <h1 className="font-heading text-h1 text-fg">{title}</h1>
          {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lead text-fg/65">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
