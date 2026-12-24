import { ABOUT } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="section">
      <div className="about-top">
        <div>
          <p className="section-eyebrow">About</p>
          <h2 className="section-title about-title">{ABOUT.title}</h2>
        </div>
        <div className="about-body">
          <p>
            I&apos;m a <strong>{ABOUT.identity}</strong> {ABOUT.intro}
          </p>
          <p>{ABOUT.today}</p>
        </div>
      </div>

      <ol className="journey">
        {ABOUT.journey.map((step) => (
          <li key={step.date} className="journey-step">
            <p className="journey-date">{step.date}</p>
            <h3 className="journey-title">{step.title}</h3>
            <p className="journey-text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
