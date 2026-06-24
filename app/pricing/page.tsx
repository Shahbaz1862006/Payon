import type { Metadata } from "next";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple plans that scale with your tables — a platform subscription plus a small per-transaction fee. Starter, Pro and Enterprise.",
};

export default function PricingPage() {
  return (
    <>
      <Pricing standalone />
      <Faq />
      <CtaBanner />
    </>
  );
}
