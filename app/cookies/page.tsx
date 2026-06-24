import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/animations/reveal";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How PayOn uses cookies and similar technologies on its website.",
};

const cookieTypes = [
  {
    name: "Strictly necessary cookies",
    required: true,
    description:
      "These cookies are essential for the website to function. They enable core features such as page navigation, access to secure areas, and form submissions. The site cannot function properly without them.",
    examples: ["Session identifiers", "CSRF tokens", "Load balancer cookies"],
  },
  {
    name: "Analytics cookies",
    required: false,
    description:
      "We use privacy-respecting analytics tools to understand how visitors interact with our website — which pages are visited, how long visitors stay, and where they come from. This data is collected in aggregate and is not used to identify individuals.",
    examples: [
      "Page view counts",
      "Traffic source data",
      "Session duration metrics",
    ],
  },
  {
    name: "Functional cookies",
    required: false,
    description:
      "These cookies allow the website to remember choices you have made (such as your preferred language or currency display) and provide enhanced, more personalised features.",
    examples: ["Language preference", "Theme preference"],
  },
];

const sections = [
  {
    id: "what-are-cookies",
    title: "What are cookies?",
    body: [
      "Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work efficiently, to remember your preferences, and to provide information to site owners.",
      "Similar technologies, such as local storage and session storage, serve comparable purposes and are covered by this policy.",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use cookies",
    body: [
      `${SITE.name} uses cookies on payon.app for the purposes described in the table below. We do not use cookies to serve targeted advertising or share data with advertising networks.`,
    ],
  },
  {
    id: "third-party",
    title: "Third-party cookies",
    body: [
      "Some cookies on our site are set by third-party services. We use analytics services that may set their own cookies on your device. These third parties are contractually required to use data collected from our site only to provide services to us, not for their own marketing purposes.",
      "We do not permit social media platforms to set tracking cookies on payon.app.",
    ],
  },
  {
    id: "managing",
    title: "Managing cookies",
    body: [
      "You can control and manage cookies in several ways. Your browser allows you to view, delete, and block cookies. Please consult your browser's help documentation for guidance:",
      "• Chrome: Settings → Privacy and security → Cookies and other site data",
      "• Firefox: Settings → Privacy & Security → Cookies and Site Data",
      "• Safari: Preferences → Privacy → Manage Website Data",
      "• Edge: Settings → Privacy, search, and services → Cookies",
      "Please note that disabling strictly necessary cookies may impair the functionality of the website. Disabling analytics cookies will not affect your ability to browse or use the site.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "We may update this Cookie Policy from time to time to reflect changes in the cookies we use or for operational, legal, or regulatory reasons. Please revisit this page periodically.",
      "Last updated: June 2025.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      `Questions about our use of cookies? Contact us at ${SITE.email}.`,
    ],
  },
];

export default function CookiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Cookie Policy"
        subtitle="How we use cookies and similar technologies on our website."
      />

      <section className="py-12 pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Overview sections */}
          {sections.slice(0, 2).map((sec, i) => (
            <Reveal key={sec.id} delay={i * 0.04}>
              <div id={sec.id} className="glass p-8">
                <h2 className="font-heading text-h3 text-fg">{sec.title}</h2>
                <div className="mt-4 space-y-4">
                  {sec.body.map((para, j) => (
                    <p key={j} className="text-fg/70 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          {/* Cookie types table */}
          <Reveal delay={0.08}>
            <div className="glass overflow-hidden">
              <div className="p-8 pb-4">
                <h2 className="font-heading text-h3 text-fg">Cookie types we use</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-8 py-3 text-left font-semibold text-fg/60 uppercase tracking-wider text-xs">Type</th>
                      <th className="px-4 py-3 text-left font-semibold text-fg/60 uppercase tracking-wider text-xs">Required</th>
                      <th className="px-4 py-3 text-left font-semibold text-fg/60 uppercase tracking-wider text-xs">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {cookieTypes.map((ct) => (
                      <tr key={ct.name}>
                        <td className="px-8 py-5 align-top">
                          <span className="font-semibold text-fg">{ct.name}</span>
                          <ul className="mt-2 space-y-0.5">
                            {ct.examples.map((ex) => (
                              <li key={ex} className="text-xs text-fg/45">· {ex}</li>
                            ))}
                          </ul>
                        </td>
                        <td className="px-4 py-5 align-top">
                          <span
                            className={`inline-block rounded-chip px-2.5 py-1 text-xs font-semibold ${
                              ct.required
                                ? "bg-brand/20 text-brand-300 border border-brand/30"
                                : "bg-white/5 text-fg/50 border border-white/10"
                            }`}
                          >
                            {ct.required ? "Always on" : "Optional"}
                          </span>
                        </td>
                        <td className="px-4 py-5 align-top text-fg/65 leading-relaxed">
                          {ct.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* Remaining sections */}
          {sections.slice(2).map((sec, i) => (
            <Reveal key={sec.id} delay={(i + 3) * 0.04}>
              <div id={sec.id} className="glass p-8">
                <h2 className="font-heading text-h3 text-fg">{sec.title}</h2>
                <div className="mt-4 space-y-4">
                  {sec.body.map((para, j) => (
                    <p key={j} className="text-fg/70 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
