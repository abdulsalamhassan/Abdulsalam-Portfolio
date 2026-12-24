import Image from "next/image";
import { RECOGNITION } from "@/lib/data";

export function HeroFeatures() {
  return (
    <div className="hero-features">
      <h2 className="hero-features-title">Featured by SIMAD University</h2>
      <div className="hero-features-grid">
        {RECOGNITION.map((entry) => (
          <a key={entry.href} href={entry.href} target="_blank" rel="noopener noreferrer" className="hero-feature">
            <span className={`hero-feature-thumb hero-feature-thumb--${entry.kind}`}>
              {entry.thumbnail && (
                <Image src={entry.thumbnail} alt="" fill sizes="(max-width: 480px) 130px, 208px" />
              )}
              {entry.kind === "video" && (
                <span className="hero-feature-play" aria-hidden="true">
                  <svg width="12" height="14" viewBox="0 0 12 14">
                    <path d="M1 1 L11 7 L1 13 Z" fill="currentColor" />
                  </svg>
                </span>
              )}
            </span>
            <span className="hero-feature-body">
              <span className="hero-feature-label">{entry.heroLabel}</span>
              <span className="hero-feature-title">{entry.title.replace("Full-Stack", "Full\u2011Stack")}</span>
              <span className="hero-feature-cta">
                {entry.heroCta} <span aria-hidden="true">↗</span>
              </span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
