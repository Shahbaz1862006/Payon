import type { ReactNode, ElementType } from "react";
import { cn } from "@/lib/utils";

type Tint = "default" | "blue" | "red";

const tints: Record<Tint, string> = {
  default: "glass",
  blue: "glass-blue",
  red: "glass-red",
};

export function GlassCard({
  children,
  tint = "default",
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  tint?: Tint;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={cn(tints[tint], className)}>{children}</Tag>;
}
