import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Linkedin, Instagram, Twitter } from "@/components/shared/icons";
import { GradientOrbs } from "@/components/shared/gradient-orbs";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free PayOn demo. Tell us about your venue and our team will reach out within one business day.",
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32">
      <GradientOrbs />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <Reveal>
            <h1 className="font-heading text-h1 text-fg">Let&apos;s talk</h1>
            <p className="mt-5 max-w-md text-lead text-fg/65">
              See PayOn live on your own menu. Book a demo and we&apos;ll show you QR ordering, bill
              splitting and payments end to end.
            </p>

            <div className="mt-10 space-y-4">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-fg/80 hover:text-brand-400">
                <span className="grid h-10 w-10 place-items-center rounded-glass bg-brand/15 text-brand-400">
                  <Mail size={18} strokeWidth={2} />
                </span>
                {SITE.email}
              </a>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-fg/80 hover:text-brand-400">
                <span className="grid h-10 w-10 place-items-center rounded-glass bg-brand/15 text-brand-400">
                  <Phone size={18} strokeWidth={2} />
                </span>
                {SITE.phone}
              </a>
              <p className="flex items-center gap-3 text-fg/80">
                <span className="grid h-10 w-10 place-items-center rounded-glass bg-brand/15 text-brand-400">
                  <MapPin size={18} strokeWidth={2} />
                </span>
                {SITE.address}
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              {[
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter / X" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-glass border border-brand/20 text-fg/70 transition-colors hover:border-brand hover:text-brand-400"
                >
                  <Icon size={18} strokeWidth={2} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
