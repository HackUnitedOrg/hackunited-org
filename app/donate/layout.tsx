import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Hack United, a 501(c)(3) nonprofit (EIN 81-2908499) running free hackathons for students. Donations keep our hackathons and workshops free.",
  alternates: { canonical: "/donate" },
  openGraph: { title: "Donate", description: "Support Hack United, a 501(c)(3) nonprofit (EIN 81-2908499) running free hackathons for students. Donations keep our hackathons and workshops free.", url: "/donate" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
