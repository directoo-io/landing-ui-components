import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function BorderBeamSection({
  label = 'Chef Showcase',
  title = 'Crafted with zero shortcuts',
  subtitle = 'Animated gradient border beam spotlighting your signature offer, chef promise, or flagship dish.',
  ctaText = 'Order Direct',
  ctaUrl = '#menu',
}: {
  label?: string;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaUrl?: string;
}) {
  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-container">
        <div className="acet-beam-box">
          <div className="acet-beam-inner" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
            <div style={{ maxWidth: 640 }}>
              <span className="acet-eyebrow">{label}</span>
              <h2 className="acet-h2">{title}</h2>
              <p className="acet-sub">{subtitle}</p>
            </div>
            <a href={ctaUrl} className="acet-shimmer-btn">{ctaText} →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
