import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/animations/reveal";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of the PayOn platform and website.",
};

const sections = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    body: [
      `These Terms of Service ("Terms") govern your access to and use of the PayOn platform and website operated by ${SITE.legalName} ("PayOn", "we", "us", or "our").`,
      "By creating an account, accessing the platform, or using any PayOn service, you agree to be bound by these Terms. If you do not agree, you may not use our services.",
      "If you are using PayOn on behalf of a business or other legal entity, you represent that you have authority to bind that entity to these Terms, and 'you' refers to both the individual and that entity.",
    ],
  },
  {
    id: "services",
    title: "Description of services",
    body: [
      "PayOn provides a QR-code-based restaurant ordering, bill-splitting, table management, and payment platform for hospitality operators ('Merchants') and their end-guests ('Diners').",
      "We reserve the right to modify, suspend, or discontinue any aspect of the service at any time, with reasonable notice where practicable. We are not liable to you or any third party for any modification, suspension, or discontinuation of services.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts and access",
    body: [
      "To access the Merchant dashboard, you must create an account. You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account.",
      "You agree to provide accurate and complete information when creating your account and to keep this information up to date. We may terminate accounts that contain materially false information.",
      "You must be at least 18 years old to create an account. By creating an account you represent that you meet this requirement.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: [
      "You may use PayOn only for lawful purposes and in accordance with these Terms. You agree not to:",
      "• Use the platform in any way that violates applicable law or regulation in the UAE, India, Turkey, or any other jurisdiction;",
      "• Upload or transmit content that is unlawful, harmful, threatening, abusive, harassing, defamatory, or otherwise objectionable;",
      "• Attempt to gain unauthorised access to any part of the platform or its related systems;",
      "• Use automated means to scrape, crawl, or extract data from the platform without our prior written consent;",
      "• Impersonate any person or entity, or misrepresent your affiliation with any person or entity.",
    ],
  },
  {
    id: "payments",
    title: "Payments and fees",
    body: [
      "Merchant accounts are charged a monthly or annual subscription fee per the plan selected at sign-up, plus a per-transaction fee on payments processed through the platform.",
      "All fees are stated in USD unless otherwise agreed. Applicable taxes are the responsibility of the Merchant.",
      "Subscriptions automatically renew at the end of each billing period unless cancelled before the renewal date. Annual subscriptions cancelled mid-year are not refunded on a pro-rata basis unless required by applicable law.",
      "PayOn uses third-party payment processors to handle subscription billing. By providing payment details, you authorise those processors to charge your payment method on a recurring basis.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: [
      "The PayOn platform, website, brand, and all associated software, designs, and content are the exclusive property of PayOn and its licensors. Nothing in these Terms grants you any right to use our trademarks, logos, or other brand assets without prior written consent.",
      "You retain ownership of any menu content, images, or other data you upload to the platform. By uploading content, you grant PayOn a non-exclusive, royalty-free licence to use, store, and display that content solely for the purpose of providing the service.",
    ],
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    body: [
      'The PayOn platform is provided on an "as is" and "as available" basis without warranties of any kind, express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement.',
      "We do not warrant that the platform will be uninterrupted, error-free, or completely secure.",
    ],
  },
  {
    id: "limitation",
    title: "Limitation of liability",
    body: [
      "To the fullest extent permitted by applicable law, PayOn shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the platform.",
      "Our total liability to you for any claim arising from these Terms or your use of the platform shall not exceed the fees paid by you to PayOn in the three months preceding the claim.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    body: [
      "These Terms are governed by the laws of the Dubai International Financial Centre (DIFC), United Arab Emirates, without regard to its conflict-of-law provisions.",
      "Any dispute arising from or relating to these Terms that cannot be resolved amicably shall be submitted to the exclusive jurisdiction of the DIFC Courts.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: [
      "We may update these Terms from time to time. We will notify you of material changes by posting a notice on our website or emailing your account address at least 14 days before the changes take effect. Your continued use of the platform after the effective date constitutes acceptance of the updated Terms.",
      "Last updated: June 2025.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      `Questions about these Terms? Reach us at ${SITE.email} or ${SITE.legalName}, ${SITE.address}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        subtitle="The terms that govern your use of the PayOn platform and website."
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
