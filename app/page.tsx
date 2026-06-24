import { Hero } from "@/components/sections/hero";
import { SocialProof } from "@/components/sections/social-proof";
import { OldVsNew } from "@/components/sections/old-vs-new";
import { FeaturesShowcase } from "@/components/sections/features-showcase";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { ForRestaurants } from "@/components/sections/for-restaurants";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { Integrations } from "@/components/sections/integrations";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Faq } from "@/components/sections/faq";
import { ClosingRow } from "@/components/sections/closing-row";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PayOn — Scan. Order. Pay. Like Magic.",
  description:
    "PayOn turns restaurant tables into live social hubs — QR ordering, split bills, and seamless payments, all in one scan. No app needed. Built for hospitality across the Middle East, Turkey, and South Asia.",
};

export default function HomePage() {
  return (
    <>
      <div id="overview">
        <Hero />
      </div>
      <SocialProof />
      <OldVsNew />
      <div id="features">
        <FeaturesShowcase />
      </div>
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <ProductShowcase />
      <ForRestaurants />
      <Testimonials />
      <div id="pricing">
        <Pricing />
      </div>
      <Integrations />
      <CtaBanner />
      <div id="faq">
        <Faq />
      </div>
      <ClosingRow />
    </>
  );
}
