import React, { useState } from 'react';

export interface MenuShowcaseItem {
  title: string;
  description: string;
  price?: string;
  image?: string;
  category?: string;
  veg?: boolean;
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
  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category).filter(Boolean) as string[]))];
  const [activeCategory, setActiveCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);

  const filtered = items.filter((item) => {
    if (vegOnly && item.veg !== true) return false;
    if (activeCategory !== 'All' && item.category !== activeCategory) return false;
    return true;
  });

  const hasVegItems = items.some((i) => typeof i.veg === 'boolean');

  return (
    <div id="menu">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.25rem',
          marginBottom: '2rem',
        }}
      >
        <div>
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
            <p style={{ margin: 0, color: 'var(--brand-muted, #78716c)', fontSize: '1rem', maxWidth: '620px' }}>
              {subtitle}
            </p>
          )}
        </div>

        {(categories.length > 1 || hasVegItems) && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.45rem 0.95rem',
                  borderRadius: '9999px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid color-mix(in srgb, var(--brand-primary, #b45309) 35%, transparent)',
                  backgroundColor: activeCategory === cat ? 'var(--brand-primary, #b45309)' : 'transparent',
                  color: activeCategory === cat ? '#ffffff' : 'var(--brand-text, #1c1917)',
                }}
              >
                {cat}
              </button>
            ))}
            {hasVegItems && (
              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                style={{
                  padding: '0.45rem 0.95rem',
                  borderRadius: '9999px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid #2f7d47',
                  backgroundColor: vegOnly ? '#2f7d47' : 'transparent',
                  color: vegOnly ? '#ffffff' : '#2f7d47',
                }}
              >
                ● Veg Only
              </button>
            )}
          </div>
        )}
      </div>

      <div className={layoutClass}>
        {filtered.map((item, idx) => (
          <article
            key={idx}
            style={{
              backgroundColor: 'var(--brand-surface, #ffffff)',
              borderRadius: 'var(--radius-card, 1rem)',
              padding: '1.35rem',
              border: '1px solid color-mix(in srgb, var(--brand-text, #1c1917) 10%, transparent)',
              flex: gridMode === 'flex' ? '1 1 260px' : undefined,
              boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
            }}
          >
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                style={{
                  width: '100%',
                  aspectRatio: '16 / 10',
                  objectFit: 'cover',
                  borderRadius: '0.75rem',
                  marginBottom: '1rem',
                  display: 'block',
                }}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
              <h3
                style={{
                  margin: '0 0 0.5rem 0',
                  fontFamily: 'var(--font-heading, Georgia, serif)',
                  fontSize: '1.2rem',
                  color: 'var(--brand-text, #1c1917)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                {typeof item.veg === 'boolean' && (
                  <span
                    aria-label={item.veg ? 'Vegetarian' : 'Non-vegetarian'}
                    style={{
                      display: 'inline-block',
                      width: '8px',
                      height: '8px',
                      borderRadius: '9999px',
                      backgroundColor: item.veg ? '#2f7d47' : '#9e2a2b',
                      flexShrink: 0,
                    }}
                  />
                )}
                <span>{item.title}</span>
              </h3>
              {item.price && (
                <span style={{ fontWeight: 700, color: 'var(--brand-primary, #b45309)', fontSize: '0.95rem', whiteSpace: 'nowrap' }}>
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
