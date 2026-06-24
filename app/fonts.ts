import { Poppins } from "next/font/google";
import localFont from "next/font/local";

/**
 * Body font — Poppins (300–500) per the brief (§2).
 */
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

/**
 * Heading font — GRIFTER Bold (§2), loaded from the licensed file in /public/fonts.
 * Exposed on `--font-grifter`; everything references it through the `font-heading`
 * Tailwind family, never the font directly.
 */
export const grifter = localFont({
  src: "../public/fonts/GRIFTER-Bold.woff2",
  variable: "--font-grifter",
  weight: "700",
  display: "swap",
});
