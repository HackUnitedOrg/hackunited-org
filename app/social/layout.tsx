import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Socials",
  description:
    "Follow Hack United on Instagram, LinkedIn, X, YouTube, and Discord.",
  alternates: { canonical: "/social" },
  openGraph: { title: "Socials", description: "Follow Hack United on Instagram, LinkedIn, X, YouTube, and Discord.", url: "/social" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
