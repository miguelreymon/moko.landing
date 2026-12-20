import { SITE_CONFIG } from '../config/siteConfig';

export function MovesSection() {
  const { movesSection } = SITE_CONFIG;

  return (
    <section className="sec s1" id="mando">
      <div className="wrap">
        <h2 className="sec-h out">{movesSection.heading}</h2>
        <p className="sec-sub">{movesSection.subtitle}</p>
      </div>
      <div className="moves-marquee" role="region" aria-label={movesSection.heading}>
        <div className="moves-track">
          <div className="moves-group" role="list">
            {movesSection.items.map((move) => (
              <div className="move-card" role="listitem" key={move.id}>
                <img src={move.image} alt={move.alt} loading="eager" />
              </div>
            ))}
          </div>
          <div className="moves-group" aria-hidden="true">
            {movesSection.items.map((move) => (
              <div className="move-card" key={`${move.id}-dup`}>
                <img src={move.image} alt="" loading="eager" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
