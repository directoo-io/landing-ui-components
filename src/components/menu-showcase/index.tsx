import React from 'react';

export interface MenuShowcaseItem {
  title: string;
  description: string;
  price?: string;
}

export interface MenuShowcaseProps {
  heading: string;
  subtitle?: string;
  items?: MenuShowcaseItem[];
  gridMode?: 'grid' | 'flex';
}

export default function MenuShowcase({
  heading,
  subtitle,
  items = [],
  gridMode = 'grid',
}: MenuShowcaseProps) {
  const layoutClass = gridMode === 'flex' ? 'platform-flex' : 'platform-grid';

  return (
    <div id="menu">
      <div style={{ marginBottom: '2rem' }}>
        <h2
          style={{
            fontFamily: 'var(--font-heading, Georgia, serif)',
            fontSize: '2rem',
            margin: '0 0 0.5rem 0',
            color: 'var(--brand-text, #1c1917)',
          }}
        >
          {heading}
        </h2>
        {subtitle && (
          <p style={{ margin: 0, color: 'var(--brand-muted, #78716c)', fontSize: '1rem' }}>
            {subtitle}
          </p>
        )}
      </div>

      <div className={layoutClass}>
        {items.map((item, idx) => (
          <article
            key={idx}
            style={{
              backgroundColor: 'var(--brand-surface, #ffffff)',
              borderRadius: 'var(--radius-card, 1rem)',
              padding: '1.5rem',
              border: '1px solid color-mix(in srgb, var(--brand-text, #1c1917) 10%, transparent)',
              flex: gridMode === 'flex' ? '1 1 260px' : undefined,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
              <h3
                style={{
                  margin: '0 0 0.5rem 0',
                  fontFamily: 'var(--font-heading, Georgia, serif)',
                  fontSize: '1.2rem',
                  color: 'var(--brand-text, #1c1917)',
                }}
              >
                {item.title}
              </h3>
              {item.price && (
                <span style={{ fontWeight: 700, color: 'var(--brand-primary, #b45309)', fontSize: '0.95rem' }}>
                  {item.price}
                </span>
              )}
            </div>
            <p style={{ margin: 0, color: 'var(--brand-muted, #78716c)', lineHeight: 1.55, fontSize: '0.95rem' }}>
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
