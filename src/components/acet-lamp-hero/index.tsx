import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function LampEffectHero({
  eyebrow = 'Signature Experience',
  headline = 'Dining under a warm spotlight.',
  subline = 'Bold flavours, open-air rooftop seating, and handcrafted plates made fresh to order.',
  ctaText = 'Order Now',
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
      <div className="acet-lamp-beam" aria-hidden="true" />
      <div className="acet-container acet-lamp-wrap">
        <div className="acet-lamp-bar" aria-hidden="true" />
        <span className="acet-eyebrow">✦ {eyebrow}</span>
        <h1 className="acet-h1" style={{ maxWidth: 760 }}>{headline}</h1>
        <p className="acet-sub" style={{ marginBottom: 28 }}>{subline}</p>
        <a href={ctaUrl} className="acet-shimmer-btn">{ctaText} →</a>
      </div>
    </section>
  );
}
