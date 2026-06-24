import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/animations/reveal";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How PayOn (Deeva PayOn Global Pvt. Ltd.) collects, uses, and protects your personal data.",
};

const sections = [
  {
    id: "overview",
    title: "Overview",
    body: [
      `This Privacy Policy describes how ${SITE.legalName} ("PayOn", "we", "us", or "our"), operator of payon.app, collects, uses, and protects information about you when you visit our website, use our platform, or interact with us.`,
      "By using the PayOn platform or website you agree to the collection and use of information in accordance with this policy. If you do not agree, please do not use our services.",
    ],
  },
  {
    id: "data-collected",
    title: "Information we collect",
    body: [
      "When you book a demo or contact us through our website, we collect the name, email address, phone number, and business details you provide.",
      "When you use the PayOn platform as a restaurant operator, we collect account credentials, venue configuration data, menu content, and transaction records necessary to operate the service.",
      "We automatically collect certain technical information such as IP address, browser type, pages viewed, and referring URLs to understand usage and improve the platform. This data is collected via standard server logs and analytics tools.",
      "We do not collect payment card numbers directly. Card data is tokenized at the point of entry and handled by our PCI-DSS-aligned payment gateway partners (including PayTabs, Telr, and Iyzico). We store only tokenized references.",
    ],
  },
  {
    id: "use",
    title: "How we use your information",
    body: [
      "To provide, maintain, and improve the PayOn platform and website.",
      "To respond to your enquiries, demo requests, and support tickets.",
      "To send product updates, security notices, and service communications you have opted into.",
      "To detect and prevent fraud, abuse, and security incidents.",
      "To comply with legal obligations under applicable law in the UAE, India, Turkey, and other jurisdictions in which we operate.",
    ],
  },
  {
    id: "sharing",
    title: "Information sharing",
    body: [
      "We do not sell your personal data. We share data only with trusted third-party service providers who assist us in operating the platform (such as cloud infrastructure, payment processing, and analytics), and only to the extent necessary for those services.",
      "We may disclose information if required to do so by law, court order, or regulatory authority, or to protect the rights and safety of our users and the public.",
      "If PayOn is involved in a merger, acquisition, or asset sale, your data may be transferred as part of that transaction. We will notify affected users by email or prominent notice on our website before data is transferred and becomes subject to a different Privacy Policy.",
    ],
  },
  {
    id: "retention",
    title: "Data retention",
    body: [
      "We retain personal data for as long as your account is active or as needed to provide the service, comply with our legal obligations, resolve disputes, and enforce our agreements.",
      "Marketing communications data is retained until you unsubscribe or request deletion. Transaction records may be retained for longer periods as required by applicable financial regulations.",
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "We implement industry-standard technical and organisational measures to protect your data, including encryption in transit (TLS), encrypted storage, access controls, and regular security reviews.",
      "No method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your data, we cannot guarantee its absolute security.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      "Depending on your location, you may have rights to access, correct, delete, restrict, or port your personal data, or to object to certain processing. To exercise any of these rights, contact us at " + SITE.email + ".",
      "If you are located in the European Economic Area, you also have the right to lodge a complaint with your local data protection authority.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    body: [
      "We use essential cookies required for the website to function, and optional analytics cookies to understand usage. You can manage cookie preferences via our Cookies page or your browser settings.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "We may update this Privacy Policy from time to time. We will notify you of significant changes by posting a notice on our website or emailing the address associated with your account. The date of the most recent revision is shown below.",
      "Last updated: June 2025.",
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    body: [
      `If you have questions about this Privacy Policy or our privacy practices, please contact us at ${SITE.email} or write to us at: ${SITE.legalName}, ${SITE.address}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your personal data."
      />

      <section className="py-12 pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {sections.map((sec, i) => (
            <Reveal key={sec.id} delay={i * 0.04}>
              <div id={sec.id} className="mb-10 glass p-8">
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
