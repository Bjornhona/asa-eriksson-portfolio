import { baseUrl } from "./metadata";

export const personSchema = {
  "@type": "Person",
  "@id": `${baseUrl}/#person`,

  // Deliberately not `siteName`: that is configurable via SITE_NAME, and when
  // it is set to the ASCII spelling the schema emitted `name` and
  // `alternateName` identically, losing the diacritic form entirely. A
  // person's name in structured data should not move with site config.
  name: "Åsa Eriksson",
  alternateName: "Asa Eriksson",

  url: `${baseUrl}/en/about`,

  jobTitle: "Digital Product & AI Engineer",

  description:
    "Swedish engineer and designer based in Barcelona, specializing in software engineering, digital products, React, Next.js and artificial intelligence.",

  image: [
    `${baseUrl}/me-portrait-2026.webp`,
    `${baseUrl}/me-working-2026.webp`,
    `${baseUrl}/me-working2.webp`,
  ],

  homeLocation: {
    "@type": "Place",
    name: "Barcelona, Spain",
  },

  knowsAbout: [
    "Software Engineering",
    "Artificial Intelligence",
    "Digital Product Development",
    "React",
    "Next.js",
    "TypeScript",
    "Frontend Engineering",
    "UX/UI Design",
    "Web Accessibility",
  ],

  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Technical University of Luleå",
      url: "https://www.ltu.se",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Universitat Politècnica de Catalunya",
      url: "https://www.upc.edu",
    },
    {
      "@type": "EducationalOrganization",
      name: "Ironhack",
      url: "https://www.ironhack.com",
    },
  ],

  sameAs: [
    "https://www.linkedin.com/in/asaeri3/",
    "https://github.com/Bjornhona",
  ],
};
