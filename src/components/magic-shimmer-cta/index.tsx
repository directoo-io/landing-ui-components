import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function ShimmerCtaSection({
  eyebrow = 'Direct Ordering',
  title = 'Ready for your next table?',
  subtitle = 'Reserve a table or order directly from our kitchen with zero middleman markup.',
  ctaText = 'Order Now',
  ctaUrl = '#menu',
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaUrl?: string;
}) {
  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-spotlight" aria-hidden="true" />
      <div className="acet-container" style={{ textAlign: 'center' }}>
        <span className="acet-eyebrow">{eyebrow}</span>
        <h2 className="acet-h2" style={{ marginInline: 'auto', maxWidth: 680 }}>{title}</h2>
        <p className="acet-sub" style={{ marginInline: 'auto', marginBottom: 26 }}>{subtitle}</p>
        <a href={ctaUrl} className="acet-shimmer-btn">{ctaText} →</a>
      </div>
    </section>
  );
}
