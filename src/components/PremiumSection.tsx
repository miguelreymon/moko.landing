import { useRef, useState, type FormEvent } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface PremiumSectionProps {
  onToast: (message: string) => void;
}

export function PremiumSection({ onToast }: PremiumSectionProps) {
  const { premiumSection, links } = SITE_CONFIG;
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      onToast(premiumSection.invalidEmailToast);
      inputRef.current?.focus();
      return;
    }

    if (links.waitlistEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(links.waitlistEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            email: trimmed,
            source: links.waitlistSource,
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setSubmitted(true);
      } catch {
        onToast(premiumSection.errorToast);
      } finally {
        setSubmitting(false);
      }
    } else {
      const subject = encodeURIComponent('Avisadme del Moko Premium');
      const body = encodeURIComponent(
        `Quiero que me avisen del Premium. Mi email: ${trimmed}`,
      );
      window.location.href = `mailto:${links.contactEmail}?subject=${subject}&body=${body}`;
      setSubmitted(true);
    }
  };

  return (
    <section className="sec s6" id="premium">
      <div className="wrap">
        <h2 className="sec-h out p">{premiumSection.heading}</h2>
        <div className="ticket">
          <div className="tag">
            <span className="pill">{premiumSection.tag}</span>
          </div>
          <h3>{premiumSection.title}</h3>
          <p>{premiumSection.description}</p>
          <div className="perf" />
          <ul className="brew">
            {premiumSection.perks.map((perk) => (
              <li key={perk}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
                </svg>
                <span>{perk}</span>
              </li>
            ))}
          </ul>
          {premiumSection.finePrint ? (
            <p className="fine">{premiumSection.finePrint}</p>
          ) : null}

          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate>
              <label className="vh" htmlFor="em">
                {premiumSection.emailLabel}
              </label>
              <input
                ref={inputRef}
                id="em"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={premiumSection.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button className="btn blue" type="submit" disabled={submitting}>
                {premiumSection.submitLabel}
              </button>
              <p className="fine fine-flush">{premiumSection.privacyNote}</p>
            </form>
          ) : (
            <div className="ok show" role="status">
              {premiumSection.successMessage}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
