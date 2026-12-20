import { SITE_CONFIG } from '../config/siteConfig';

export function GamesSection() {
  const { gamesSection } = SITE_CONFIG;

  return (
    <section className="sec s3" id="juegos">
      <div className="wrap">
        <h2 className="sec-h out">{gamesSection.heading}</h2>
      </div>
      <div className="games-marquee" role="region" aria-label={gamesSection.heading}>
        <div className="games-track">
          <div className="games-group" role="list">
            {gamesSection.games.map((game) => (
              <article
                className={`tile ${game.variant}`}
                role="listitem"
                key={game.id}
              >
                <img src={game.image} alt={game.alt} loading="eager" />
                <p>{game.description}</p>
              </article>
            ))}
          </div>
          <div className="games-group" aria-hidden="true">
            {gamesSection.games.map((game) => (
              <article
                className={`tile ${game.variant}`}
                key={`${game.id}-dup`}
              >
                <img src={game.image} alt="" loading="eager" />
                <p>{game.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
