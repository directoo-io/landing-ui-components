import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function GlowingCardsSection({
  label = 'Why Choose Us',
  title = 'Built with precision & care',
  cards = [],
}: {
  label?: string;
  title?: string;
  cards?: Array<{ title: string; desc?: string; description?: string; icon?: string }>;
}) {
  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-container">
        <span className="acet-eyebrow">{label}</span>
        <h2 className="acet-h2">{title}</h2>
        <div className="acet-glow-grid">
          {cards.map((card, i) => (
            <div key={i} className="acet-card" style={{ padding: 24 }}>
              <div style={{ fontSize: 24, marginBottom: 12 }}>{card.icon || '✦'}</div>
              <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem', fontWeight: 700, color: 'var(--acet-text)' }}>{card.title}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--acet-muted)' }}>{card.desc || card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
