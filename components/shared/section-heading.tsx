import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <div className={cn("mb-4 flex", align === "center" ? "justify-center" : "justify-start")}>
          <Badge>{eyebrow}</Badge>
        </div>
      )}
      <h2 className="font-heading text-h2 text-fg">{title}</h2>
      {subtitle && <p className="mt-4 text-lead text-fg/65">{subtitle}</p>}
    </Reveal>
  );
}
