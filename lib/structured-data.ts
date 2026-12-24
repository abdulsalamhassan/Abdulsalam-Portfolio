import { EDUCATION, EXPERIENCE, RECOGNITION, SITE_CONFIG, type Project } from "@/lib/data";

const { siteUrl } = SITE_CONFIG;

const PERSON_ID = `${siteUrl}/#person`;
const WEBSITE_ID = `${siteUrl}/#website`;
const UNIVERSITY = { "@type": "CollegeOrUniversity", name: EDUCATION.university, url: "https://simad.edu.so" };

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.alternateNames,
  url: siteUrl,
  image: `${siteUrl}${SITE_CONFIG.profileImage}`,
  jobTitle: SITE_CONFIG.role,
  description: SITE_CONFIG.profile,
  sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin, SITE_CONFIG.facebook],
  worksFor: EXPERIENCE.filter((entry) => entry.period.endsWith("Present")).map((entry) => ({
    "@type": "Organization",
    name: entry.company,
    ...(entry.url ? { url: entry.url } : {}),
  })),
  // Still a student, so an affiliation rather than `alumniOf`.
  affiliation: UNIVERSITY,
  hasCredential: EDUCATION.certifications.map((certification) => ({
    "@type": "EducationalOccupationalCredential",
    name: certification.name,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: certification.issuer },
  })),
  subjectOf: RECOGNITION.map((entry) => ({
    "@type": entry.kind === "article" ? "Article" : "CreativeWork",
    ...(entry.kind === "article" ? { headline: entry.title } : { name: entry.title }),
    url: entry.href,
    datePublished: entry.published,
    publisher: UNIVERSITY,
  })),
  address: { "@type": "PostalAddress", addressLocality: "Mogadishu", addressCountry: "SO" },
  knowsAbout: [
    "AI product engineering",
    "Large language models",
    "Retrieval-augmented generation",
    "Document AI",
    "Speech AI",
    "Backend engineering",
    "NestJS",
    "FastAPI",
    "Next.js",
    "PostgreSQL",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: siteUrl,
  name: SITE_CONFIG.name,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

const profilePage = {
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profile`,
  url: siteUrl,
  name: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
};

export const HOME_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [website, profilePage, person],
};

export function projectStructuredData(project: Project) {
  const url = `${siteUrl}/projects/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        url,
        name: project.title,
        description: project.seo.description,
        image: `${siteUrl}/og/${project.slug}.png`,
        keywords: project.tags,
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_CONFIG.name, url: siteUrl },
        contributor: { "@type": "Person", "@id": PERSON_ID, name: SITE_CONFIG.name, url: siteUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_CONFIG.name, item: siteUrl },
          { "@type": "ListItem", position: 2, name: project.card.title, item: url },
        ],
      },
    ],
  };
}
