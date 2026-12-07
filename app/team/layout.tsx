import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the students who organize Hack United and the United Hacks hackathon series.",
  alternates: { canonical: "/team" },
  openGraph: { title: "Team", description: "Meet the students who organize Hack United and the United Hacks hackathon series.", url: "/team" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
