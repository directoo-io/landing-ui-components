import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function AuroraHero({
  eyebrow = 'Rooftop & Kitchen',
  headline = 'Evenings lit by aurora & flavour.',
  subline = 'From wood-fired pizzas and Asian wok classics to freshly brewed coffee under the stars.',
  ctaText = 'Explore Menu',
  ctaUrl = '#menu',
}: {
  eyebrow?: string;
  headline?: string;
  subline?: string;
  ctaText?: string;
  ctaUrl?: string;
}) {
  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-aurora-layer" aria-hidden="true" />
      <div className="acet-container" style={{ textAlign: 'center', paddingTop: 64, paddingBottom: 64 }}>
        <span className="acet-eyebrow">✦ {eyebrow}</span>
        <h1 className="acet-h1" style={{ maxWidth: 820, marginInline: 'auto' }}>{headline}</h1>
        <p className="acet-sub" style={{ marginInline: 'auto', marginBottom: 30 }}>{subline}</p>
        <a href={ctaUrl} className="acet-shimmer-btn">{ctaText} →</a>
      </div>
    </section>
  );
}
