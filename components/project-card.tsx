import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
}

export const STATUS_CLASS: Record<Project["status"], string> = {
  Live: "badge-live",
  "In Development": "badge-dev",
  Completed: "badge-completed",
};

export function ProjectCard({ project }: ProjectCardProps) {
  const variant = project.size === "featured" ? "pcard--featured" : `pcard--regular pcard--${project.size ?? "half"}`;

  return (
    <article className={`pcard ${variant}`}>
      <div className="pcard-top">
        <p className="pcard-eyebrow">{project.context}</p>
        <span className={`pcard-badge ${STATUS_CLASS[project.status]}`}>{project.status}</span>
      </div>

      <h3 className="pcard-title">{project.title}</h3>
      <p className="pcard-desc">{project.description}</p>

      {project.highlights.length > 0 ? (
        <div className="pcard-bullets">
          {project.highlights.map((highlight) => (
            <div key={highlight} className="pcard-bullet">
              <span className="pcard-bullet-dot" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      ) : null}

      <div className="pcard-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="pcard-tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="pcard-links">
        <Link href={`/projects/${project.slug}`} className="pcard-link" aria-label={`View case study: ${project.title}`}>
          View case study
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
