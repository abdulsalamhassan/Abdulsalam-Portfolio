import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";

export const STATUS_CLASS: Record<Project["status"], string> = {
  Live: "badge-live",
  "In Development": "badge-dev",
  Completed: "badge-completed",
};

export function ProjectCard({ project }: { project: Project }) {
  const { card } = project;

  return (
    <article className="pcard">
      <div className="pcard-image" style={{ background: card.background }}>
        <Image src={card.image} alt={card.imageAlt} fill sizes="(max-width: 600px) 100vw, 520px" />
      </div>
      <div className="pcard-meta">
        <span>{project.context}</span>
        <span className={`pcard-status ${STATUS_CLASS[project.status]}`}>{project.status}</span>
      </div>
      <h3 className="pcard-title">
        <Link href={`/projects/${project.slug}`}>{card.title}</Link>
      </h3>
      <p className="pcard-desc">{card.summary}</p>
      <p className="pcard-tools">{card.tags.join(", ")}</p>
    </article>
  );
}
