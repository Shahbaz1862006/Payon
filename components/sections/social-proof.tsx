import { ShieldCheck, Lock, CreditCard } from "lucide-react";
import { SOCIAL_PROOF_LOGOS, TRUST_BADGES } from "@/lib/constants";
import { Reveal } from "@/components/animations/reveal";

const badgeIcons = [ShieldCheck, Lock, CreditCard];

export function SocialProof() {
  // Doubled list so the marquee loops seamlessly (animation translates -50%).
  const logos = [...SOCIAL_PROOF_LOGOS, ...SOCIAL_PROOF_LOGOS];

  return (
    <section className="border-y border-brand/10 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-widest text-fg/50">
            Trusted by restaurants in Dubai, Istanbul &amp; beyond
          </p>
        </Reveal>

        {/* Logo marquee (placeholder wordmarks — swap for real brand logos when available) */}
        <div className="no-scrollbar relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-marquee gap-12">
            {logos.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap font-heading text-lg text-fg/35"
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {TRUST_BADGES.map((badge, i) => {
            const Icon = badgeIcons[i] ?? ShieldCheck;
            return (
              <span
                key={badge}
                className="glass flex items-center gap-2 px-4 py-2 text-sm font-medium text-fg/80"
              >
                <Icon size={16} strokeWidth={2} className="text-brand-400" />
                {badge}
              </span>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
