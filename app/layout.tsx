import type React from "react";
import type { Metadata } from "next";
import "@/app/globals.css";
import "@/components/shell.css";
import "@/components/journey/journey.css";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import AnnouncementBanner from "@/components/announcement-banner";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import MotionLayer from "@/components/motion-layer";
import ClickSpark from "@/components/obsidian/click-spark";
import { SITE_URL, organizationJsonLd } from "@/lib/structured-data";

const sans = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-sans",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hack United | Free online hackathons for students (501(c)(3) nonprofit)",
    template: "%s | Hack United",
  },
  description:
    "Hack United is a student-led 501(c)(3) nonprofit running free online hackathons and workshops. 7 United Hacks events since 2023, 5,000+ participants from 50+ countries. United Hacks V8 runs January 8 to 10, 2027.",
  keywords: [
    "Hack United",
    "United Hacks",
    "online hackathon",
    "free hackathon for students",
    "student hackathon",
    "beginner hackathon",
    "nonprofit hackathon",
  ],
  authors: [{ name: "Hack United Team" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hack United",
    description:
      "Join our community of young developers, participate in hackathons, and make an impact through code.",
    url: SITE_URL,
    siteName: "Hack United",
    images: [
      {
        url: "/images/hackunitedsplash.png",
        width: 1200,
        height: 630,
        alt: "Hack United - Empowering Teen Developers",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hackunited_",
    title: "Hack United",
    description: "Free online hackathons and workshops for students, run by a student-led 501(c)(3) nonprofit.",
    images: ["/images/hackunitedsplash.png"],
  },
  icons: [
    {
      rel: "icon",
      type: "image/png",
      sizes: "32x32",
      url: "/images/main-globe-icon.png",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "16x16",
      url: "/images/main-globe-icon.png",
    },
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      url: "/images/main-globe-icon.png",
    },
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/images/main-globe-icon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/main-globe-icon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/main-globe-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body
        id="top"
        className={`${sans.variable} ${serif.variable} ${mono.variable}`}
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <div className="flex min-h-screen flex-col">
            <AnnouncementBanner />
            <SiteHeader />
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </div>
          <MotionLayer />
          <ClickSpark />
        </ThemeProvider>
      </body>
    </html>
  );
}
