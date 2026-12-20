import type { RefObject } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { MokoLogo } from './MokoLogo';

interface FinalCtaProps {
  finalRef: RefObject<HTMLElement | null>;
  onShare: () => void;
  onCopy: () => void;
}

export function FinalCta({ finalRef, onShare, onCopy }: FinalCtaProps) {
  const { finalCta, links } = SITE_CONFIG;
  const year = new Date().getFullYear();

  return (
    <section className="final" id="jugar" ref={finalRef}>
      <div className="wrap">
        <MokoLogo />
        <h2 className="out">{finalCta.heading}</h2>
        <p className="bubble">{finalCta.subtitle}</p>
        <div className="stack">
          <a className="btn green big" href={links.gameUrl}>
            <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
            {finalCta.ctaLabel}
          </a>
          <button className="btn blue" type="button" onClick={onShare} hidden aria-hidden="true" style={{ display: 'none' }}>
            {finalCta.shareLabel}
          </button>
          <button className="link" type="button" onClick={onCopy} hidden aria-hidden="true" style={{ display: 'none' }}>
            {finalCta.copyLabel}
          </button>
        </div>
      </div>
      <div
        className="mascots"
        role="img"
        aria-label={finalCta.mascotsAriaLabel}
      />
      <div className="hill">
        <small>
          © {year} Moko ·{' '}
          <a href={links.privacyUrl}>{finalCta.privacyLinkLabel}</a> ·{' '}
          <a href={`mailto:${links.contactEmail}`}>
            {finalCta.contactLinkLabel}
          </a>
        </small>
      </div>
    </section>
  );
}
