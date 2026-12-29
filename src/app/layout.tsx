import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Zilla_Slab } from "next/font/google";
import type { ReactNode } from "react";
import { defaultChartLabel, restoreChartLabelScript } from "@/chart-label";
import { SiteHeader } from "@/components/site-header";
import "@/styles/variables.css";
import "@/styles/base.css";

// Downloaded at build time and served from our own site.
const zillaSlab = Zilla_Slab({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-zilla-slab",
});
const atkinsonHyperlegible = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-atkinson-hyperlegible",
});

export const metadata: Metadata = {
  title: "Guitar Reference",
  description: "Guitar chords and scales, the notes in them, and how they relate to keys.",
  // Applies to every page until the content has been reviewed.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { colorScheme: "light dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script changes the label before React starts, so a mismatch there is expected.
    <html
      lang="en"
      className={`${zillaSlab.variable} ${atkinsonHyperlegible.variable}`}
      data-chart-label={defaultChartLabel}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreChartLabelScript }} />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
