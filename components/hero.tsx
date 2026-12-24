import Image from "next/image";
import Link from "next/link";
import { HeroFeatures } from "@/components/hero-features";
import { SITE_CONFIG } from "@/lib/data";

export function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <div className="hero-left">
          <p className="hero-eyebrow">{SITE_CONFIG.role}</p>
          <h1 className="hero-name">{SITE_CONFIG.name.replace(" H.", "\u00a0H.")}</h1>
          <p className="hero-tagline">{SITE_CONFIG.tagline}</p>

          <div className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            {SITE_CONFIG.availability}
          </div>

          <div className="hero-actions">
            <Link href="#work" className="hero-cta">
              View Selected Work
              <span className="hero-cta-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <Link href="#contact" className="hero-cta-secondary">
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-photo-wrap">
            <Image src={SITE_CONFIG.profileImage} alt={SITE_CONFIG.name} priority width={832} height={768} sizes="(max-width: 900px) 160px, 340px" />
          </div>
        </div>
      </div>

      <HeroFeatures />
    </section>
  );
}
