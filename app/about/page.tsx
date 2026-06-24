import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "PayOn is a Dubai-headquartered restaurant ordering and payment platform — registered in India as Deeva PayOn Global Pvt. Ltd. — with offices in Dubai, Istanbul and Jaipur.",
};

const milestones = [
  { year: "May 2024", title: "PayOn is founded", body: "Deeva PayOn Global Pvt. Ltd. is incorporated, with Dubai as global HQ." },
  { year: "2024", title: "First venues go live", body: "Early restaurants in Dubai put their tables on QR-first ordering and payments." },
  { year: "2025", title: "Across three regions", body: "Offices in Dubai, Istanbul and Jaipur serve venues across the Middle East, Turkey and South Asia." },
  { year: "Next", title: "The OS for restaurants", body: "An open platform with APIs and integrations for the entire hospitality stack." },
];

const team = [
  { name: "Founder & CEO", role: "Vision & Product" },
  { name: "Head of Engineering", role: "Platform & Payments" },
  { name: "Head of Growth", role: "Middle East & Turkey" },
  { name: "Head of Partnerships", role: "South Asia" },
];

function teamInitials(label: string) {
  return label
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About PayOn"
        title="Dining, beautifully orchestrated"
        subtitle={SITE.mission}
      />

      {/* Story */}
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="glass h-full p-8">
              <h2 className="font-heading text-h3 text-fg">Our story</h2>
              <p className="mt-4 text-fg/70">
                PayOn was founded in 2024 with a Dubai headquarters and an Indian entity,{" "}
                {SITE.legalName} (incorporated May 31, 2024). We set out to fix the most overlooked
                part of eating out — everything that happens between sitting down and walking out.
              </p>
              <p className="mt-4 text-fg/70">
                We&apos;re not a generic payment processor. PayOn is the end-to-end dine-in
                workflow — ordering, splitting, table management and payment — in one QR-first flow
                built specifically for hospitality.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-blue h-full p-8">
              <h2 className="font-heading text-h3 text-fg">Our vision</h2>
              <p className="mt-4 text-2xl font-heading text-gradient">The OS for restaurants, globally.</p>
              <p className="mt-4 text-fg/70">
                Tagline and all: where restaurant tables stop being furniture and start behaving
                like live social hubs. We&apos;re building the connective tissue between diners,
                staff, kitchens and payments — region by region.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {SITE.offices.map((city) => (
                  <span
                    key={city}
                    className="flex items-center gap-1.5 rounded-chip border border-brand/25 bg-brand/10 px-3 py-1.5 text-sm text-fg/80"
                  >
                    <MapPin size={14} strokeWidth={2} className="text-brand-400" />
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Milestone timeline */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-center font-heading text-h2 text-fg">The journey so far</h2>
          </Reveal>
          <div className="relative mt-12 space-y-8 before:absolute before:left-[19px] before:top-2 before:h-full before:w-px before:bg-brand/20">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08}>
                <div className="relative flex gap-6">
                  <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-glass bg-brand font-heading text-sm text-white shadow-brand-glow">
                    {i + 1}
                  </span>
                  <div className="glass flex-1 p-5">
                    <p className="text-xs font-medium uppercase tracking-widest text-brand-400">
                      {m.year}
                    </p>
                    <h3 className="mt-1 font-heading text-h3 text-fg">{m.title}</h3>
                    <p className="mt-1 text-fg/65">{m.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-center font-heading text-h2 text-fg">The people behind PayOn</h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-fg/60">
              A team spread across the Middle East and South Asia, building for the regions we know
              best.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.06}>
                <div className="glass flex h-full flex-col items-center p-7 text-center">
                  {/* Swap for Freepik professional headshots when licensed assets are available (§14). */}
                  <span
                    className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-600 font-heading text-xl text-white"
                    aria-hidden
                  >
                    {teamInitials(member.name)}
                  </span>
                  <h3 className="mt-4 font-heading text-base text-fg">{member.name}</h3>
                  <p className="mt-1 text-sm text-fg/55">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="glass flex flex-col items-center p-10 text-center">
              <h2 className="font-heading text-h3 text-fg">Want to build the OS for restaurants?</h2>
              <p className="mt-3 max-w-lg text-fg/65">
                We&apos;re always looking for people who care about hospitality and great software in
                equal measure. Reach out — we&apos;d love to talk.
              </p>
              <div className="mt-6">
                <Button href="/contact">Get in touch</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
