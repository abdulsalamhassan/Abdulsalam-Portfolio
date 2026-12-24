import Link from "next/link";
import { Section } from "@/components/section";
import { SITE_CONFIG } from "@/lib/data";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Have a system that needs to work?">
      <p className="contact-sub">
        I take on a small number of projects and collaborations in AI, backend and institutional software. Tell me what you are trying to fix.
      </p>

      <div className="contact-btns">
        <Link href={`mailto:${SITE_CONFIG.email}`} className="contact-btn contact-btn-primary">
          Email Me
        </Link>
        <Link href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer" className="contact-btn contact-btn-ghost">
          GitHub
        </Link>
        <Link
          href={SITE_CONFIG.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn contact-btn-ghost"
        >
          LinkedIn
        </Link>
      </div>
    </Section>
  );
}
