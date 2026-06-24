import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-chip border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand-400",
        className,
      )}
    >
      {children}
    </span>
  );
}
