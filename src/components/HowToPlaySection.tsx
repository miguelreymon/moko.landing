import { SITE_CONFIG } from '../config/siteConfig';

export function HowToPlaySection() {
  const { howToPlaySection } = SITE_CONFIG;

  return (
    <section className="sec s2" id="como">
      <div className="wrap">
        <h2 className="sec-h out sec-h-narrow">
          {howToPlaySection.heading}
        </h2>
        <ol className="steps">
          {howToPlaySection.steps.map((step) => (
            <li className="ui" key={step.title}>
              <strong>{step.title}</strong>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <p className="note">{howToPlaySection.note}</p>
      </div>
    </section>
  );
}
