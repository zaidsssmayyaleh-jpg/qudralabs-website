import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import { ViewTransition } from "react";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ThemeScript } from "@/components/theme-script";
import { company } from "@/lib/content";

/**
 * Single committed family per impeccable's brand register: "tech / dev tools /
 * fintech, one committed sans, usually." Manrope is a clean modern grotesque
 * with a variable weight axis, professional at display sizes, not on any
 * reject list. JetBrains Mono handles taxonomy / data / IDs.
 */

const manrope = Manrope({
  variable: "--font-display-family",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const SITE_URL = "https://qudralabs.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Qudra Labs — Production AI, built by senior practitioners",
    template: "%s · Qudra Labs",
  },
  description:
    "Qudra Labs is a founder-led AI consultancy. We design, build, and ship production AI systems for enterprise and government across the United States and the Arab world.",
  openGraph: {
    title: "Qudra Labs",
    description:
      "Production AI, built by senior practitioners. Strategy, custom builds, and transformation programs for enterprise and government.",
    type: "website",
    url: SITE_URL,
    siteName: "Qudra Labs",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qudra Labs",
    description:
      "Production AI, built by senior practitioners. Strategy, custom builds, and transformation programs for enterprise and government.",
  },
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090706" },
    { media: "(prefers-color-scheme: light)", color: "#f5efe8" },
  ],
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  description: company.description,
  email: company.email,
  sameAs: [company.linkedin],
  address: company.locations.map((l) => ({
    "@type": "PostalAddress",
    addressLocality: l,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {/*
          Persistent nav and footer, isolated from page transitions. Page
          transitions live in each page component, not here, so layouts
          don't override per-page enter/exit animations.
        */}
        <ViewTransition name="persistent-nav">
          <Nav />
        </ViewTransition>
        <main id="main" className="flex-1">
          {children}
        </main>
        <ViewTransition name="persistent-footer">
          <Footer />
        </ViewTransition>
      </body>
    </html>
  );
}
