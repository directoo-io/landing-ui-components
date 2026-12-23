import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function BentoGridSection({
  label = 'Featured Collection',
  title = 'Explore our signature highlights',
  subtitle = 'Asymmetric Bento Grid built for dishes, spaces, or features.',
  items = [],
}: {
  label?: string;
  title?: string;
  subtitle?: string;
  items?: Array<{ title?: string; name?: string; desc?: string; description?: string; image?: string; badge?: string }>;
}) {
  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-container">
        <span className="acet-eyebrow">{label}</span>
        <h2 className="acet-h2">{title}</h2>
        {subtitle && <p className="acet-sub">{subtitle}</p>}
        <div className="acet-bento">
          {items.slice(0, 6).map((item, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <div key={idx} className={`acet-card ${isWide ? 'acet-bento-wide' : ''}`} style={{ display: 'flex', flexDirection: 'column' }}>
                {item.image && (
                  <div style={{ height: isWide ? 240 : 190, overflow: 'hidden', position: 'relative' }}>
                    <img src={item.image} alt={item.name || item.title || ''} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    {item.badge && (
                      <span style={{ position: 'absolute', top: 12, left: 12, padding: '4px 10px', borderRadius: 999, background: 'rgba(9,9,11,0.82)', color: 'var(--acet-primary)', fontSize: 11, fontWeight: 700 }}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
                <div style={{ padding: 20 }}>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem', fontWeight: 700, color: 'var(--acet-text)' }}>{item.name || item.title}</h3>
                  {(item.desc || item.description) && (
                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'var(--acet-muted)' }}>{item.desc || item.description}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
