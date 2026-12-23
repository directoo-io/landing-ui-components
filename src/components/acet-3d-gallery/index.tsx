import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function ParallaxGallerySection({
  label = 'Our Space',
  title = '3D Perspective Gallery',
  items = [],
}: {
  label?: string;
  title?: string;
  items?: Array<{ label?: string; title?: string; image?: string; src?: string }>;
}) {
  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-container">
        <span className="acet-eyebrow">{label}</span>
        <h2 className="acet-h2">{title}</h2>
        <div className="acet-3d-grid">
          {items.slice(0, 8).map((item, idx) => (
            <div key={idx} className="acet-3d-card">
              <div className="acet-card acet-3d-inner">
                {(item.image || item.src) && (
                  <div style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}>
                    <img src={item.image || item.src} alt={item.label || item.title || ''} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                )}
                <div style={{ padding: 14, fontSize: 13, fontWeight: 700, color: 'var(--acet-text)' }}>
                  {item.label || item.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
