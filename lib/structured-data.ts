// Structured data (schema.org JSON-LD) describing Hack United for search and answer engines.
// Keep these facts in sync with components/home/data.ts and public/llms.txt.

export const SITE_URL = "https://www.hackunited.org";

const pastHackathons = [
  { name: "United Hacks V1", theme: "Mental Health", start: "2023-08-04", end: "2023-08-06", participants: 400, url: "https://unitedhacks23.devpost.com/" },
  { name: "United Hacks V2", theme: "Resolutions", start: "2024-01-12", end: "2024-01-14", participants: 400, url: "https://unitedhacksv2.devpost.com/" },
  { name: "United Hacks V3", theme: "Communication", start: "2024-09-06", end: "2024-09-08", participants: 150, url: "https://unitedhacksv3.devpost.com/" },
  { name: "United Hacks V4", theme: "Social Impact", start: "2025-01-17", end: "2025-01-19", participants: 400, url: "https://unitedhacksv4.devpost.com/" },
  { name: "United Hacks V5", theme: "Entertainment", start: "2025-07-11", end: "2025-07-13", participants: 1250, url: "https://unitedhacksv5.devpost.com/" },
  { name: "United Hacks V6", theme: "Human Interaction", start: "2026-01-16", end: "2026-01-18", participants: 1200, url: "https://unitedhacksv6.devpost.com/" },
  { name: "United Hacks V7", theme: "Sports", start: "2026-07-10", end: "2026-07-12", participants: 1250, url: "https://unitedhacksv7.devpost.com/" },
];

const organizerRef = { "@id": `${SITE_URL}/#organization` };
const online = "https://schema.org/OnlineEventAttendanceMode";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["NGO", "EducationalOrganization"],
      "@id": `${SITE_URL}/#organization`,
      name: "Hack United",
      alternateName: ["HackUnited"],
      url: SITE_URL,
      logo: `${SITE_URL}/images/Logo.png`,
      image: `${SITE_URL}/images/hackunitedsplash.png`,
      description:
        "Hack United is a student-led 501(c)(3) nonprofit that runs free, online hackathons (United Hacks) and workshops for students worldwide. Since August 2023 it has run 7 hackathons with 5,000+ participants from 50+ countries.",
      nonprofitStatus: "Nonprofit501c3",
      taxID: "81-2908499",
      email: "humans@hackunited.org",
      areaServed: "Worldwide",
      knowsAbout: ["Hackathons", "Computer programming", "Software engineering", "STEM education"],
      sameAs: [
        "https://instagram.com/hack_united",
        "https://linkedin.com/company/hack-united",
        "https://x.com/hackunited_",
        "https://youtube.com/@hack_united",
        "https://github.com/HackUnitedOrg",
      ],
      contactPoint: [
        { "@type": "ContactPoint", contactType: "general", email: "humans@hackunited.org" },
        { "@type": "ContactPoint", contactType: "sponsorships", email: "sponsors@hackunited.org" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Hack United",
      publisher: organizerRef,
      inLanguage: "en-US",
    },
    {
      "@type": "EventSeries",
      "@id": `${SITE_URL}/#united-hacks`,
      name: "United Hacks",
      description:
        "United Hacks is Hack United's free, online, global hackathon, held twice a year, usually in January and July, and open to anyone aged 13 and up.",
      url: "https://unitedhacks.hackunited.org/",
      organizer: organizerRef,
      eventAttendanceMode: online,
      isAccessibleForFree: true,
      subEvent: [
        ...pastHackathons.map((h) => ({
          "@type": "Hackathon",
          name: h.name,
          about: `${h.theme} theme`,
          description: `${h.name}: an online hackathon run by Hack United with ${h.participants}+ participants. Theme: ${h.theme}.`,
          startDate: h.start,
          endDate: h.end,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: online,
          location: { "@type": "VirtualLocation", url: h.url },
          isAccessibleForFree: true,
          url: h.url,
          organizer: organizerRef,
        })),
        {
          "@type": "Hackathon",
          name: "United Hacks V8",
          description:
            "United Hacks V8: a free, three-day online hackathon by Hack United with $25,000+ in prizes. Open to anyone 13+, teams of 1 to 4.",
          startDate: "2027-01-08T19:00:00-05:00",
          endDate: "2027-01-10T20:00:00-05:00",
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: online,
          location: { "@type": "VirtualLocation", url: "https://unitedhacks.hackunited.org/" },
          isAccessibleForFree: true,
          url: "https://unitedhacks.hackunited.org/",
          organizer: organizerRef,
        },
      ],
    },
  ],
};
