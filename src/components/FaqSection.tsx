import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export function FaqSection() {
  const { faqSection } = SITE_CONFIG;
  const [openId, setOpenId] = useState<string | null>(
    faqSection.items[0]?.id ?? null,
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="sec s7" id="faqs">
      <div className="wrap">
        <h2 className="sec-h out r">{faqSection.heading}</h2>
        <p className="sec-sub">{faqSection.subtitle}</p>
        <div className="faq-list">
          {faqSection.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div className={isOpen ? 'ui faq-item open' : 'ui faq-item'} key={item.id}>
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="faq-a"
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
