import { SITE_CONFIG } from '../config/siteConfig';

export function MokoLogo() {
  return (
    <img
      className="logo-img"
      src={SITE_CONFIG.branding.logoImage}
      alt={SITE_CONFIG.branding.logoAlt}
      width={695}
      height={366}
    />
  );
}
