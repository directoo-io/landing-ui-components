import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function InfiniteMovingCardsSection({
  label = 'Guest Voices',
  title = 'Loved by our community',
  items = [],
}: {
  label?: string;
  title?: string;
  items?: Array<{ text?: string; quote?: string; author?: string; role?: string }>;
}) {
  const list = items.length > 0 ? items : [
    { text: 'Incredible ambience and unforgettable flavours.', author: 'Aarav K.', role: 'Regular Guest' },
    { text: 'Fast direct ordering and warm hospitality every time.', author: 'Meera S.', role: 'Google Reviewer' },
  ];

  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-container">
        <span className="acet-eyebrow">{label}</span>
        <h2 className="acet-h2">{title}</h2>
        <div className="acet-marquee">
          <div className="acet-marquee-track">
            {[...list, ...list].map((item, idx) => (
              <div key={idx} className="acet-card acet-moving-card">
                <div style={{ color: 'var(--acet-primary)', marginBottom: 10, fontSize: 13 }}>★★★★★</div>
                <p style={{ margin: '0 0 14px', fontSize: 14, lineHeight: 1.6, color: 'var(--acet-text)' }}>
                  “{item.text || item.quote}”
                </p>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--acet-primary)' }}>{item.author || 'Guest'}</div>
                {item.role && <div style={{ fontSize: 11, color: 'var(--acet-muted)' }}>{item.role}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
