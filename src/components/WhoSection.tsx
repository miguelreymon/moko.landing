import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export function WhoSection() {
  const { whoSection } = SITE_CONFIG;
  const [activeId, setActiveId] = useState<string>(whoSection.tabs[0].id);

  return (
    <section className="sec s4" id="quien">
      <div className="wrap">
        <h2 className="sec-h out r">{whoSection.heading}</h2>
        <div className="ui who">
          <span className="pill">{whoSection.pill}</span>
          <div
            className="tabs"
            role="tablist"
            aria-label={whoSection.tablistAriaLabel}
          >
            {whoSection.tabs.map((tab) => {
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className="tab"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          {whoSection.tabs.map((tab) => {
            const selected = tab.id === activeId;
            return (
              <div
                key={tab.id}
                className="tabpanel"
                id={`panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${tab.id}`}
                hidden={!selected}
              >
                <img src={tab.image} alt={tab.alt} loading="lazy" />
                <div>
                  <h3>{tab.title}</h3>
                  <p>{tab.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
