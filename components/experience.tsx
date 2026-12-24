import { Section } from "@/components/section";
import { EXPERIENCE } from "@/lib/data";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Leading products and the teams behind them.">
      <div className="experience-list">
        {EXPERIENCE.map((entry) => (
          <div key={`${entry.company}-${entry.role}`} className="experience-item">
            <div className="experience-top">
              <div>
                <p className="experience-role">{entry.role}</p>
                <p className="experience-company">{entry.company}</p>
              </div>
              <span className="experience-period">{entry.period}</span>
            </div>
            {entry.bullets.length > 0 ? (
              <div className="experience-bullets">
                {entry.bullets.map((bullet) => (
                  <div key={bullet} className="experience-bullet">
                    <span className="experience-bullet-dot" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
