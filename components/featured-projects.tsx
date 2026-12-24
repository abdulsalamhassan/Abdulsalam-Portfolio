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
      <p className="projects-note">
        <strong>{PROJECTS_NOTE.value}</strong> {PROJECTS_NOTE.text}
      </p>
    </Section>
  );
}
