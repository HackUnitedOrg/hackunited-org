import type { Metadata } from "next";
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { hackathons } from "@/components/home/data"

const stat = (h: (typeof hackathons)[number], label: string) =>
  [...h.stats, ...(h.moreStats ?? [])].find((x) => x.label === label)?.value ?? "-"

const whatWeDo = [
  "Free-to-enter hackathons with real-world challenges",
  "Workshops led by industry professionals",
  "Mentorship programs connecting students with experienced developers",
  "Community building through our Discord server and social media",
]

export const metadata: Metadata = {
  title: "About",
  description:
    "Hack United is a student-led 501(c)(3) nonprofit (EIN 81-2908499) that runs free online hackathons, industry-led workshops, and mentorship for students in 50+ countries.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About", description: "Hack United is a student-led 501(c)(3) nonprofit (EIN 81-2908499) that runs free online hackathons, industry-led workshops, and mentorship for students in 50+ countries.", url: "/about" },
};

const faqs = [
  {
    q: "What is Hack United?",
    a: "Hack United is a student-led 501(c)(3) nonprofit (EIN 81-2908499) that runs United Hacks, a free online hackathon held twice a year (usually January and July), plus workshops and mentorship for students.",
  },
  {
    q: "Is United Hacks free?",
    a: "Yes. Entry, workshops, and resources are free for everyone, worldwide. No payment details are needed.",
  },
  {
    q: "Who can join a Hack United hackathon?",
    a: "Anyone aged 13 or older, anywhere in the world. Students and professionals are both welcome, and no prior coding experience is required. Teams have 1 to 4 people.",
  },
  {
    q: "Is United Hacks online or in person?",
    a: "Fully online. Announcements, mentoring, team formation, and workshops happen in the Hack United Discord, and projects are submitted on Devpost.",
  },
  {
    q: "When is the next United Hacks?",
    a: "United Hacks V8 runs January 8 to 10, 2027 (opening ceremony January 8 at 7:00pm ET). Register at unitedhacksv8.devpost.com.",
  },
  {
    q: "How big are Hack United's hackathons?",
    a: "Across 7 United Hacks events since August 2023, 5,000+ participants from 50+ countries have taken part. Recent editions (V5, V6, V7) each had 1,200+ participants.",
  },
  {
    q: "How are projects judged?",
    a: "Industry judges, including engineers from Oracle, Amazon, and Walmart, score projects on creativity, technical complexity, practicality, design, and presentation.",
  },
  {
    q: "How can I sponsor or judge?",
    a: "Email sponsors@hackunited.org to sponsor, or humans@hackunited.org to judge or mentor.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function AboutPage() {
  return (
    <main className="hu-home">
      <div className="hu-wrap hu-page-head max-w-4xl">
        <p className="hu-label">
          <b>501(c)(3)</b>
          <span>Hack United</span>
        </p>
        <h1 className="hu-display mt-7" data-split>
          <em>About</em>
        </h1>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

        <p className="hu-lead mt-10">
          Hack United is a student-led 501(c)(3) nonprofit (EIN 81-2908499) that runs United Hacks, a free online
          hackathon held twice a year, usually in January and July. Since August 2023 we have run 7 hackathons with 5,000+ participants
          from 50+ countries, and our Discord community has 3,000+ members. United Hacks V8 runs January 8 to 10, 2027.
        </p>

        <div className="mt-16 space-y-14">
          <section className="border-t border-[var(--hu-line)] pt-8">
            <h2 className="hu-h3">
              <em>Our</em> mission
            </h2>
            <p className="hu-lead mt-4">
              Hack United is dedicated to empowering the next generation of innovators through accessible technology
              education and hands-on experience. We believe that by equipping students with both technical skills and
              essential soft skills, we can help them thrive in the rapidly evolving tech landscape.
            </p>
          </section>

          <section className="border-t border-[var(--hu-line)] pt-8">
            <h2 className="hu-h3">
              <em>Our</em> story
            </h2>
            <p className="hu-lead mt-4">
              Started by a group of passionate developers who recognized the gap between traditional education and
              industry demands, Hack United began as a small community initiative and has since grown into a
              recognized 501(c)(3) non-profit organization. Our founders experienced firsthand the challenges of
              breaking into the tech industry and were determined to create a supportive environment for others facing
              similar obstacles.
            </p>
          </section>

          <section className="border-t border-[var(--hu-line)] pt-8">
            <h2 className="hu-h3">
              <em>What</em> we do
            </h2>
            <p className="hu-lead mt-4">
              We organize hackathons, workshops, and educational programs that focus on both technical skills and
              professional development. Our events are designed to be inclusive, welcoming participants of all skill
              levels and backgrounds.
            </p>
            <ul className="mt-6">
              {whatWeDo.map((item, i) => (
                <li
                  key={item}
                  className="flex gap-4 border-b border-[var(--hu-line)] py-3.5 text-[var(--hu-fg)]"
                >
                  <span className="hu-mono pt-1 text-[11px] text-[var(--hu-accent)]">0{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-[var(--hu-line)] pt-8">
            <h2 className="hu-h3">
              <em>Every</em> United Hacks so far
            </h2>
            <p className="hu-lead mt-4">
              Participants, projects, and prize pools for each edition. Projects and winners are public on each event&apos;s Devpost
              page.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-[var(--hu-fg)]">
                <thead className="hu-mono text-[11px] uppercase text-[var(--hu-accent)]">
                  <tr>
                    <th className="py-3 pr-4">Edition</th>
                    <th className="py-3 pr-4">Dates</th>
                    <th className="py-3 pr-4">Theme</th>
                    <th className="py-3 pr-4">Participants</th>
                    <th className="py-3 pr-4">Projects</th>
                    <th className="py-3 pr-4">Prize pool</th>
                    <th className="py-3">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {hackathons.map((h) => (
                    <tr key={h.title} className="border-b border-[var(--hu-line)]">
                      <td className="py-3 pr-4">{h.title}</td>
                      <td className="py-3 pr-4">{h.date}</td>
                      <td className="py-3 pr-4">{h.theme.replace(/ Theme$/, "")}</td>
                      <td className="py-3 pr-4">{stat(h, "Participants")}</td>
                      <td className="py-3 pr-4">{stat(h, "Projects")}</td>
                      <td className="py-3 pr-4">{stat(h, "Prize Pool")}</td>
                      <td className="py-3">
                        <a href={h.devpost} target="_blank" rel="noopener noreferrer" className="underline">
                          Devpost
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="border-t border-[var(--hu-line)] pt-8">
            <h2 className="hu-h3">
              <em>Frequently</em> asked questions
            </h2>
            <dl className="mt-6">
              {faqs.map((f) => (
                <div key={f.q} className="border-b border-[var(--hu-line)] py-4">
                  <dt className="font-medium text-[var(--hu-fg)]">{f.q}</dt>
                  <dd className="mt-2 text-[var(--hu-fg-2)]">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <Link href="/" className="hu-btn hu-btn-ghost">
            <ArrowLeft className="h-4 w-4" />
            Return to home
          </Link>
        </div>
      </div>
    </main>
  )
}
