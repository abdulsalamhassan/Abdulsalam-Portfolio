import Link from "next/link";
import { LogoTile } from "@/components/logo-tile";
import { Section } from "@/components/section";
import { EXPERIENCE, PROJECTS } from "@/lib/data";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I work.">
      <ol className="experience-list">
        {EXPERIENCE.map((entry) => {
          const projects = PROJECTS.filter((project) => entry.projects?.includes(project.slug));

          return (
            <li key={`${entry.company}-${entry.role}`} className="experience-item">
              <div className="experience-rail">
                <LogoTile name={entry.company} logo={entry.logo} initials={entry.initials} />
              </div>
              <div className="experience-body">
                <div>
                  <h3 className="experience-role">{entry.role}</h3>
                  <p className="experience-company">{entry.note ? `${entry.company}, ${entry.note}` : entry.company}</p>
                  <p className="experience-period">{entry.period}</p>
                </div>
                <div>
                  <p className="experience-summary">{entry.summary}</p>
                  {projects.length > 0 ? (
                    <p className="experience-projects">
                      {projects.map((project) => (
                        <Link key={project.slug} href={`/projects/${project.slug}`}>
                          {project.card.title}
                        </Link>
                      ))}
                    </p>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
