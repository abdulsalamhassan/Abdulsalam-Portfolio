import Image from "next/image";
import { RECOGNITION, SITE_CONFIG } from "@/lib/data";

export function HeroFeatures() {
  return (
    <div className="hero-features">
      <h2 className="hero-features-title">Featured by SIMAD University</h2>
      <div className="hero-features-grid">
        {RECOGNITION.map((entry) => (
          <a key={entry.href} href={entry.href} target="_blank" rel="noopener noreferrer" className="hero-feature">
            <span className={`hero-feature-thumb hero-feature-thumb--${entry.kind}`}>
              {entry.kind === "video" ? (
                <>
                  <Image src={SITE_CONFIG.profileImage} alt="" fill sizes="208px" className="hero-feature-photo" />
                  <span className="hero-feature-play" aria-hidden="true">
                    <svg width="14" height="16" viewBox="0 0 14 16">
                      <path d="M1.5 1 L13 8 L1.5 15 Z" fill="currentColor" />
                    </svg>
                  </span>
                </>
              ) : (
                <Image src="/logos/simad.png" alt="" width={112} height={120} className="hero-feature-crest" />
              )}
            </span>
            <span className="hero-feature-body">
              <span className="hero-feature-label">{entry.label}</span>
              <span className="hero-feature-title">{entry.title.replace("Full-Stack", "Full\u2011Stack")}</span>
              <span className="hero-feature-cta">
                {entry.cta} <span aria-hidden="true">↗</span>
              </span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
