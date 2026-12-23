import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function SpotlightHero({
  eyebrow = 'Spotlight Hero',
  headline = 'Crafted for memorable dining moments.',
  subline = 'Experience chef-curated flavours, warm hospitality, and effortless direct ordering.',
  ctaText = 'Order Now',
  ctaUrl = '#menu',
  heroImage = '',
}: {
  eyebrow?: string;
  headline?: string;
  subline?: string;
  ctaText?: string;
  ctaUrl?: string;
  heroImage?: string;
}) {
  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-grid-bg" aria-hidden="true" />
      <div className="acet-spotlight" aria-hidden="true" />
      <div
        className="acet-container"
        style={{ display: 'grid', gridTemplateColumns: heroImage ? '1.1fr 0.9fr' : '1fr', gap: 40, alignItems: 'center' }}
      >
        <div>
          <span className="acet-eyebrow">✦ {eyebrow}</span>
          <h1 className="acet-h1">{headline}</h1>
          <p className="acet-sub" style={{ marginBottom: 28 }}>{subline}</p>
          <a href={ctaUrl} className="acet-shimmer-btn">{ctaText} →</a>
        </div>
        {heroImage && (
          <div className="acet-card" style={{ aspectRatio: '4 / 3' }}>
            <img src={heroImage} alt={headline} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
      </div>
    </section>
  );
}
