import { LogoTile } from "@/components/logo-tile";
import { Section } from "@/components/section";
import { EDUCATION } from "@/lib/data";

const FACTS = [
  { label: "Dates", value: EDUCATION.period },
  { label: "Level", value: EDUCATION.level },
  { label: "GPA", value: EDUCATION.gpa },
];

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I learn.">
      <div className="edu-grid">
        <div className="edu-degree">
          <LogoTile name={EDUCATION.university} logo={EDUCATION.logo} initials={EDUCATION.initials} />
          <h3 className="edu-degree-name">{EDUCATION.degree}</h3>
          <p className="edu-university">{EDUCATION.university}</p>
          <dl className="edu-facts">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="edu-certs-title">Certificates</h3>
          <ul className="edu-certs">
            {EDUCATION.certifications.map((certification) => (
              <li key={certification.name} className="edu-cert">
                <LogoTile
                  name={certification.issuer ?? certification.name}
                  logo={certification.logo}
                  initials={certification.initials}
                />
                <div>
                  <h4 className="edu-cert-name">{certification.name}</h4>
                  {certification.issuer ? <p className="edu-cert-issuer">{certification.issuer}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
