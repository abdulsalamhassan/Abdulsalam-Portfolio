import { EDUCATION, EXPERIENCE, PROJECTS, RECOGNITION, SITE_CONFIG } from "@/lib/data";

export const dynamic = "force-static";

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

/** A plain-text summary of the site for AI tools, see https://llmstxt.org. */
export function GET() {
  const { siteUrl } = SITE_CONFIG;

  const text = `# ${SITE_CONFIG.name}

> ${SITE_CONFIG.description}

${SITE_CONFIG.profile}

Also known as ${SITE_CONFIG.alternateNames.join(" and ")}. Based in ${SITE_CONFIG.location}.

## Current and past roles

${list(EXPERIENCE.map((entry) => `${entry.role}, ${entry.company}${entry.note ? ` (${entry.note})` : ""}, ${entry.period}: ${entry.summary}`))}

## Projects

${list(PROJECTS.map((project) => `[${project.title}](${siteUrl}/projects/${project.slug}): ${project.description} Status: ${project.status}.`))}

## Featured by SIMAD University

${list(RECOGNITION.map((entry) => `[${entry.title}](${entry.href}): ${entry.label}`))}

## Education

${list([
  `${EDUCATION.degree}, ${EDUCATION.university}, ${EDUCATION.period} (${EDUCATION.level})`,
  ...EDUCATION.certifications.map((certification) => `${certification.name}, ${certification.issuer}`),
])}

## Links

${list([`[Website](${siteUrl})`, `[GitHub](${SITE_CONFIG.github})`, `[LinkedIn](${SITE_CONFIG.linkedin})`, `[Facebook](${SITE_CONFIG.facebook})`])}
`;

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
