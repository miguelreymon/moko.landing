import { SITE_CONFIG } from '../config/siteConfig';

interface StickyBarProps {
  visible: boolean;
}

export function StickyBar({ visible }: StickyBarProps) {
  const { hero, links } = SITE_CONFIG;

  return (
    <div className={visible ? 'sticky on' : 'sticky'}>
      <a className="btn green w-full" href={links.gameUrl}>
        {hero.ctaLabel}
      </a>
    </div>
  );
}
