import { Section } from "@/components/section";
import { ABOUT_PARAGRAPHS, PROFILE_FACTS } from "@/lib/data";

const HIGHLIGHT_PATTERN =
  /(SIMAD AI Institute|Techpoint Solutions|DirectAid Somalia|code verifies what the model says and people make the decisions that matter)/;

export function About() {
  return (
    <Section id="about" eyebrow="About" title="I build systems institutions can rely on.">
      <div className="about-grid">
        <div className="about-body">
          {ABOUT_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph}>
              {paragraph.split(HIGHLIGHT_PATTERN).map((part, index) =>
                index % 2 === 1 ? (
                  <span key={`${part}-${index}`} className="about-hl">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </p>
          ))}
        </div>

        <div className="about-card">
          <div className="about-card-row">
            <span className="about-card-label">Focus</span>
            <span className="about-card-val">{PROFILE_FACTS.focus}</span>
          </div>
          <div className="about-card-row">
            <span className="about-card-label">Base</span>
            <span className="about-card-val">{PROFILE_FACTS.base}</span>
          </div>
          <div className="about-card-row">
            <span className="about-card-label">Current</span>
            {PROFILE_FACTS.current.map((role) => (
              <span key={role} className="about-card-val">
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
