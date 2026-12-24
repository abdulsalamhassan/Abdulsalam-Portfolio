import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { STATUS_CLASS } from "@/components/project-card";
import { PROJECTS, SITE_CONFIG } from "@/lib/data";
import { projectStructuredData } from "@/lib/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return {};

  const title = `${project.seo.title} | ${SITE_CONFIG.name}`;
  const { description } = project.seo;
  const url = `/projects/${slug}`;
  const image = { url: `/og/${slug}.png`, width: 1200, height: 630, alt: project.card.imageAlt };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className="case-study">
      <JsonLd data={projectStructuredData(project)} />

      <div className="case-study-topbar">
        <Link href="/#work" className="case-study-back">
          ← Back to Selected Work
        </Link>
        <Link href="/" className="case-study-home-name">
          {SITE_CONFIG.name}
        </Link>
      </div>

      <header className="case-study-header">
        <div className="case-study-header-top">
          <p className="case-study-eyebrow">{project.context}</p>
          <span className={`pcard-badge ${STATUS_CLASS[project.status]}`}>{project.status}</span>
        </div>

        <h1 className="case-study-title">{project.title}</h1>
        <p className="case-study-desc">{project.description}</p>

        <div className="case-study-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="pcard-tag case-study-tag">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <section className="case-study-section">
        <h2 className="case-study-section-title">The problem</h2>
        <p className="case-study-paragraph">{project.problem}</p>
      </section>

      <section className="case-study-section">
        <h2 className="case-study-section-title">My role</h2>
        <p className="case-study-paragraph">{project.role}</p>
      </section>

      <section className="case-study-section">
        <h2 className="case-study-section-title">How it works</h2>
        <ArchitectureDiagram layers={project.diagram} />
      </section>

      <section className="case-study-section">
        <h2 className="case-study-section-title">Key decisions</h2>
        <div className="case-study-bullets">
          {project.decisions.map((decision) => (
            <div key={decision} className="case-study-bullet">
              <span className="case-study-bullet-dot" />
              <span>{decision}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="case-study-section">
        <h2 className="case-study-section-title">The trade-off</h2>
        <p className="case-study-paragraph">{project.tradeoff}</p>
      </section>

      <Footer />
    </div>
  );
}
