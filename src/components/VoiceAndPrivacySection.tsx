import { SITE_CONFIG } from '../config/siteConfig';

export function VoiceAndPrivacySection() {
  const { voiceAndPrivacySection } = SITE_CONFIG;

  return (
    <section className="sec s5" id="voz">
      <div className="wrap">
        <h2 className="sec-h out">{voiceAndPrivacySection.heading}</h2>
        <p className="sec-sub">{voiceAndPrivacySection.subtitle}</p>
        <div className="chat">
          {voiceAndPrivacySection.bubbles.map((bubble, idx) => (
            <div
              key={`${bubble.speaker}-${idx}`}
              className={`bub ${bubble.speaker}`}
            >
              {bubble.speaker === 'moko' && bubble.label ? (
                <small>{bubble.label}</small>
              ) : null}
              {bubble.text}
            </div>
          ))}
        </div>
        <p className="hint">{voiceAndPrivacySection.hint}</p>

        <h2 className="sec-h out y nots-h">
          {voiceAndPrivacySection.notNeededHeading}
        </h2>
        <div className="nots">
          {voiceAndPrivacySection.notNeededItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="ui privacy">
          <span className="pill">{voiceAndPrivacySection.privacyPill}</span>
          <h3>{voiceAndPrivacySection.privacyTitle}</h3>
          <p>{voiceAndPrivacySection.privacyDescription}</p>
        </div>
      </div>
    </section>
  );
}
