import Link from "next/link";
import { SITE, FEATURES } from "@/lib/constants";
import { Linkedin, Instagram, Twitter } from "@/components/shared/icons";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/about#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Features",
    links: FEATURES.slice(0, 5).map((f) => ({ label: f.name, href: `/features/${f.slug}` })),
  },
  {
    title: "Resources",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/#faq" },
      { label: "Integrations", href: "/#integrations" },
      { label: "Support", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "LinkedIn", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "Twitter / X", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-[#F0F6FF]">
      <div
        className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-[24rem] w-[24rem] rounded-full bg-brand/20 blur-[130px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Link href="/" className="font-heading text-2xl text-brand">
              PayOn
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F0F6FF]/60">
              {SITE.tagline}
            </p>
            <p className="mt-4 text-sm text-[#F0F6FF]/50">
              {SITE.offices.join(" · ")}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-sm uppercase tracking-wider text-[#F0F6FF]/90">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#F0F6FF]/60 transition-colors hover:text-brand-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-[#F0F6FF]/50">
            © {new Date().getFullYear()} {SITE.legalName} ·{" "}
            <Link href="/privacy" className="hover:text-brand-300">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="hover:text-brand-300">
              Terms
            </Link>{" "}
            ·{" "}
            <Link href="/cookies" className="hover:text-brand-300">
              Cookies
            </Link>
          </p>
          <div className="flex items-center gap-3">
            {[
              { Icon: Linkedin, label: "LinkedIn" },
              { Icon: Instagram, label: "Instagram" },
              { Icon: Twitter, label: "Twitter / X" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-chip border border-white/15 text-[#F0F6FF]/70 transition-colors hover:border-brand hover:text-brand-300"
              >
                <Icon size={18} strokeWidth={2} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
