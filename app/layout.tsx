import type { Metadata, Viewport } from "next";
import { poppins, grifter } from "./fonts";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SITE } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "PayOn — Scan. Order. Pay. Like Magic.",
    template: "%s · PayOn",
  },
  description:
    "PayOn turns restaurant tables into live social hubs — QR ordering, split bills, and seamless payments, all in one scan. No app needed.",
  keywords: [
    "QR ordering",
    "restaurant payments",
    "bill splitting",
    "dine-in technology",
    "hospitality SaaS",
    "table management",
  ],
  authors: [{ name: SITE.legalName }],
  openGraph: {
    title: "PayOn — Scan. Order. Pay. Like Magic.",
    description:
      "QR ordering, split bills, and seamless payments in one scan. Built for restaurants across the Middle East, Turkey and South Asia.",
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "PayOn" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PayOn — Scan. Order. Pay. Like Magic.",
    description: "QR ordering, split bills, and seamless payments in one scan.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#DBEAF4" },
    { media: "(prefers-color-scheme: dark)", color: "#0E142C" },
  ],
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  slogan: SITE.tagline,
  foundingDate: "2024-05-31",
  email: SITE.email,
  address: SITE.offices.map((city) => ({ "@type": "PostalAddress", addressLocality: city })),
  description:
    "PayOn digitizes the dine-in experience through QR-code ordering, bill splitting, waiter requests and integrated payments for restaurants across the Middle East, Turkey and South Asia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${grifter.variable}`}>
      <body className="font-body antialiased" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:glass focus:px-4 focus:py-2"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
