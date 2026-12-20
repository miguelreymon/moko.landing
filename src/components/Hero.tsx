import type { RefObject } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { MokoLogo } from './MokoLogo';
import { TvPhoneStage } from './TvPhoneStage';

interface HeroProps {
  heroRef: RefObject<HTMLElement | null>;
}

export function Hero({ heroRef }: HeroProps) {
  const { hero, links } = SITE_CONFIG;

  return (
    <header className="hero" ref={heroRef}>
      <div className="wrap">
        <MokoLogo />
        <h1>
          <span className="out">{hero.titleLine1}</span>{' '}
          <span className="out y">{hero.titleLine2}</span>
        </h1>
        <TvPhoneStage />
        <p className="bubble">{hero.subtitle}</p>
        <div className="stack" hidden aria-hidden="true" style={{ display: 'none' }}>
          <a className="btn green big" href={links.gameUrl}>
            <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
            {hero.ctaLabel}
          </a>
        </div>
        <div className="hero-browser">
          <div className="hero-browser-top">
            <span className="hero-browser-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <small>{hero.signCaption}</small>
          </div>
          <div className="hero-browser-body">
            <a
              className="hero-browser-bar"
              href={links.gameUrl}
              aria-label={`Abrir ${links.gameDomainLabel}`}
            >
              <svg
                className="hero-browser-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18" />
                <path d="M12 3a14 14 0 0 1 0 18" />
                <path d="M12 3a14 14 0 0 0 0 18" />
              </svg>
              <b>
                {links.gameDomainLabel}
                <i className="caret" aria-hidden="true" />
              </b>
              <span className="hero-browser-go" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
      <div
        className="mascots"
        role="img"
        aria-label={hero.mascotsAriaLabel}
      />
      <div className="hill" />
    </header>
  );
}
