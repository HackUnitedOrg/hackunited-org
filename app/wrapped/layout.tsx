import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Wrapped",
  description:
    "A look back at the year at Hack United.",
  alternates: { canonical: "/wrapped" },
  openGraph: { title: "Wrapped", description: "A look back at the year at Hack United.", url: "/wrapped" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
