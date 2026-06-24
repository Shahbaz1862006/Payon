import { cn } from "@/lib/utils";

/**
 * Ambient drifting gradient orbs used behind hero / CTA / footer sections (§6.1, §6.11).
 * Decorative only — hidden from assistive tech. Drift animation respects reduced-motion
 * via the global CSS rule.
 */
export function GradientOrbs({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div className="absolute -left-24 top-[-10%] h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-[120px] animate-drift" />
      <div
        className="absolute right-[-10%] top-[20%] h-[24rem] w-[24rem] rounded-full bg-brand-300/25 blur-[120px] animate-drift"
        style={{ animationDelay: "-3s" }}
      />
      <div
        className="absolute bottom-[-15%] left-[30%] h-[26rem] w-[26rem] rounded-full bg-brand-500/20 blur-[130px] animate-drift"
        style={{ animationDelay: "-5s" }}
      />
    </div>
  );
}
