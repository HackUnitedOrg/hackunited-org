import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Join the Hack United team",
  description:
    "Apply to volunteer with Hack United, the student-led nonprofit behind the United Hacks online hackathon series.",
  alternates: { canonical: "/apply" },
  openGraph: { title: "Join the Hack United team", description: "Apply to volunteer with Hack United, the student-led nonprofit behind the United Hacks online hackathon series.", url: "/apply" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
