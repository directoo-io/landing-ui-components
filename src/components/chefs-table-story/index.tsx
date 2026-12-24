import React from 'react';

export interface ChefsTableStoryProps {
  eyebrow?: string;
  heading: string;
  quote: string;
  chefName?: string;
  story?: string;
  imageUrl?: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

export default function ChefsTableStory({
  eyebrow = "The Chef's Philosophy",
  heading,
  quote,
  chefName,
  story,
  imageUrl,
  ctaLabel = 'Inquire for Private Dining',
  ctaUrl = '/book-table',
}: ChefsTableStoryProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '2.5rem',
        alignItems: 'center',
      }}
    >
      <div>
        {eyebrow && (
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--brand-primary, #b45309)',
              marginBottom: '0.75rem',
            }}
          >
            {eyebrow}
          </div>
        )}
        <h2
          style={{
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            margin: '0 0 1.25rem 0',
            color: 'var(--section-heading-color, var(--brand-text, #1c1917))',
          }}
        >
          {heading}
        </h2>
        {story && (
          <p style={{ margin: '0 0 1.75rem 0', fontSize: '1rem', lineHeight: 1.7, color: 'var(--brand-muted, #78716c)' }}>
            {story}
          </p>
        )}
        {ctaLabel && (
          <a
            href={ctaUrl}
            style={{
              display: 'inline-block',
              background: 'var(--btn-bg, var(--brand-primary, #b45309))',
              color: 'var(--btn-text, #ffffff)',
              padding: '0.85rem 1.75rem',
              borderRadius: 'var(--radius-button, 9999px)',
              fontWeight: 600,
              fontSize: '0.88rem',
              textDecoration: 'none',
            }}
          >
            {ctaLabel}
          </a>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {imageUrl && (
          <div
            style={{
              borderRadius: 'var(--radius-card, 1rem)',
              overflow: 'hidden',
              border: '1px solid var(--card-border, rgba(0,0,0,0.1))',
            }}
          >
            <img
              src={imageUrl}
              alt={chefName || heading}
              loading="lazy"
              style={{
                width: '100%',
                aspectRatio: '16 / 10',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        )}
        <blockquote
          style={{
            margin: 0,
            backgroundColor: 'var(--brand-surface, #ffffff)',
            borderRadius: 'var(--radius-card, 1rem)',
            padding: '2.25rem',
            border: '1px solid var(--card-border, rgba(0,0,0,0.1))',
          }}
        >
        <p
          style={{
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: '1.35rem',
            fontStyle: 'italic',
            lineHeight: 1.55,
            margin: '0 0 1.25rem 0',
            color: 'var(--brand-text, #1c1917)',
          }}
        >
          “{quote}”
        </p>
        {chefName && (
          <footer style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--brand-primary, #b45309)' }}>
            {chefName}
          </footer>
        )}
        </blockquote>
      </div>
    </div>
  );
}
