import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { PROJECTS, PROJECTS_NOTE } from "@/lib/data";

export function FeaturedProjects() {
  return (
    <Section id="work" eyebrow="Selected Work" title="Software for institutions that cannot afford guesswork.">
      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <div className="projects-note">
        <p className="projects-note-total">
          <strong>{PROJECTS_NOTE.value}</strong> <span>{PROJECTS_NOTE.text}</span>
        </p>
        <ul className="projects-note-fields" aria-label="Fields">
          {PROJECTS_NOTE.fields.map((field) => (
            <li key={field}>{field}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
