import React from 'react';

export interface HeroCoastalProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  imageUrl?: string;
}

export default function HeroCoastal({
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  ctaUrl = '#menu',
  imageUrl,
}: HeroCoastalProps) {
  return (
    <div
      style={{
        maxWidth: 'var(--section-container-max-width, 1200px)',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: imageUrl ? 'repeat(auto-fit, minmax(280px, 1fr))' : '1fr',
        gap: '2.5rem',
        alignItems: 'center',
        padding: '2.5rem 1.5rem 3.25rem',
      }}
    >
      <div>
        {eyebrow && (
          <span
            style={{
              display: 'inline-block',
              padding: '0.35rem 0.9rem',
              borderRadius: 'var(--radius-button, 9999px)',
              backgroundColor: 'color-mix(in srgb, var(--brand-accent, #f59e0b) 18%, transparent)',
              color: 'var(--brand-primary, #b45309)',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            {eyebrow}
          </span>
        )}
        <h1
          style={{
            fontFamily: 'var(--font-heading, Georgia, serif)',
            fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
            lineHeight: 1.1,
            margin: '0 0 1rem 0',
            color: 'var(--brand-text, #1c1917)',
          }}
        >
          {headline}
        </h1>
        {subheadline && (
          <p
            style={{
              fontSize: '1.125rem',
              lineHeight: 1.65,
              color: 'var(--brand-muted, #78716c)',
              maxWidth: '620px',
              margin: '0 0 1.75rem 0',
            }}
          >
            {subheadline}
          </p>
        )}
        {ctaLabel && (
          <a
            href={ctaUrl}
            style={{
              display: 'inline-block',
              backgroundColor: 'var(--brand-primary, #b45309)',
              color: '#ffffff',
              padding: '0.85rem 1.75rem',
              borderRadius: 'var(--radius-button, 9999px)',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            {ctaLabel}
          </a>
        )}
      </div>

      {imageUrl && (
        <div
          style={{
            borderRadius: 'var(--radius-card, 1rem)',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
          }}
        >
          <img
            src={imageUrl}
            alt={headline}
            style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
          />
        </div>
      )}
    </div>
  );
}
