import { Facebook, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="contact-panel">
        <p className="section-eyebrow">Contact</p>
        <h2 className="section-title">Tell me what you need built.</h2>
        <p className="contact-sub">I take on a small number of AI, backend and business software projects.</p>

        <div className="contact-btns">
          <a href={`mailto:${SITE_CONFIG.email}`} className="contact-btn contact-btn-primary">
            <Mail size={18} aria-hidden="true" />
            {SITE_CONFIG.email}
          </a>
          <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="contact-btn">
            <Linkedin size={18} aria-hidden="true" />
            LinkedIn
          </a>
          <a href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer" className="contact-btn">
            <Github size={18} aria-hidden="true" />
            GitHub
          </a>
          <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer" className="contact-btn">
            <Facebook size={18} aria-hidden="true" />
            Facebook
          </a>
        </div>

        <p className="contact-location">
          <MapPin size={18} aria-hidden="true" />
          {SITE_CONFIG.location}
        </p>
      </div>
    </section>
  );
}
