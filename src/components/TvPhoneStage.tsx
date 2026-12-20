import { SITE_CONFIG } from '../config/siteConfig';

export function TvPhoneStage() {
  const { howToPlaySection } = SITE_CONFIG;

  return (
    <div className="stage">
      <div className="tv">
        <img
          src={howToPlaySection.tvImage}
          alt={howToPlaySection.tvImageAlt}
          loading="eager"
          width={760}
          height={428}
        />
      </div>
      <div className="tv-stand" />
      <div className="phone" aria-label={howToPlaySection.phoneAriaLabel}>
        <div className="scr">
          <svg viewBox="0 0 120 160" aria-hidden="true">
            <g className="bone">
              <path d="M40 50 L80 50 M48 100 L72 100 M40 50 L48 100 M80 50 L72 100 M48 100 L44 132 M72 100 L76 132" />
              <g className="arm-l">
                <path d="M40 50 L26 80 L18 108" />
                <circle className="dot" cx="26" cy="80" r="5" stroke="none" />
                <circle className="dot" cx="18" cy="108" r="5" stroke="none" />
              </g>
              <g className="arm-r">
                <path d="M80 50 L94 80 L102 108" />
                <circle className="dot" cx="94" cy="80" r="5" stroke="none" />
                <circle className="dot" cx="102" cy="108" r="5" stroke="none" />
              </g>
            </g>
            <circle className="dot" cx="60" cy="22" r="8" />
            <g className="dot">
              <circle cx="40" cy="50" r="5" />
              <circle cx="80" cy="50" r="5" />
              <circle cx="48" cy="100" r="5" />
              <circle cx="72" cy="100" r="5" />
              <circle cx="44" cy="132" r="5" />
              <circle cx="76" cy="132" r="5" />
            </g>
          </svg>
          <div className="rec">{howToPlaySection.phoneBadge}</div>
        </div>
      </div>
    </div>
  );
}
