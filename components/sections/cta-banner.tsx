import { Button } from "@/components/ui/button";
import { GradientOrbs } from "@/components/shared/gradient-orbs";
import { Reveal } from "@/components/animations/reveal";

export function CtaBanner() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-glass bg-ink px-6 py-20 text-center text-[#F0F6FF]">
        <GradientOrbs />
        <Reveal className="relative">
          <h2 className="mx-auto max-w-2xl font-heading text-h2">
            Ready to transform your restaurant?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lead text-[#F0F6FF]/65">
            Join hundreds of venues turning tables into live social hubs. Setup takes minutes — no
            app, no new hardware required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact">Book a Free Demo</Button>
            <Button href="/features" variant="outline">
              See It Live
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
