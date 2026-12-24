import React from 'react';

export interface MichelinEditorialHeroProps {
  coordinates?: string;
  hours?: string;
  eyebrow?: string;
  headline: string;
  subline?: string;
  heroImage?: string;
  primaryCta?: string;
  primaryUrl?: string;
  secondaryCta?: string;
  secondaryUrl?: string;
}

export default function MichelinEditorialHero({
  coordinates = '18.3382° N, 84.1225° E · COASTAL KITCHEN',
  hours = 'TUE – SUN · 18:30 – 23:00',
  eyebrow = '2026 CULINARY SELECTION',
  headline,
  subline,
  heroImage,
  primaryCta = 'Reserve a Table',
  primaryUrl = '/book-table',
  secondaryCta = 'Explore Tasting Menu',
  secondaryUrl = '#tasting-menu',
}: MichelinEditorialHeroProps) {
  return (
    <section
      style={{
        background: 'var(--section-bg, linear-gradient(160deg, #0b0a09 0%, #1c1714 55%, #0f0d0b 100%))',
        color: '#f5efe6',
        padding: '2rem 1.5rem 3.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {heroImage && (
        <>
          <img
            src={heroImage}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.32,
              pointerEvents: 'none',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(11,10,9,0.78) 0%, rgba(11,10,9,0.62) 50%, rgba(11,10,9,0.92) 100%)',
              pointerEvents: 'none',
            }}
          />
        </>
      )}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 'var(--section-container-max-width, 1200px)',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '2.75rem',
        }}
      >
        {/* Corner-pinned micro-bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.7rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(245, 239, 230, 0.65)',
            borderBottom: '1px solid rgba(217, 180, 95, 0.2)',
            paddingBottom: '1rem',
          }}
        >
          <span>{coordinates}</span>
          <span>{hours}</span>
        </div>

        {/* Center editorial typography */}
        <div style={{ maxWidth: '820px' }}>
          {eyebrow && (
            <div
              style={{
                display: 'inline-block',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#d9b45f',
                marginBottom: '1.25rem',
              }}
            >
              ✦ {eyebrow}
            </div>
          )}
          <h1
            style={{
              fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
              fontSize: 'var(--section-heading-size, clamp(2.8rem, 6vw, 5rem))',
              fontWeight: 'var(--section-heading-weight, 500)' as any,
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              margin: '0 0 1.5rem 0',
              color: 'var(--section-heading-color, #faf6ee)',
            }}
          >
            {headline}
          </h1>
          {subline && (
            <p
              style={{
                fontSize: 'var(--section-body-size, 1.125rem)',
                lineHeight: 'var(--section-line-height, 1.7)' as any,
                color: 'var(--brand-muted, rgba(245, 239, 230, 0.74))',
                maxWidth: '580px',
                margin: '0 0 2.5rem 0',
              }}
            >
              {subline}
            </p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            {primaryCta && (
              <a
                href={primaryUrl}
                style={{
                  background: 'var(--btn-bg, var(--brand-primary, #d9b45f))',
                  color: 'var(--btn-text, #110e0b)',
                  padding: '0.95rem 2rem',
                  borderRadius: 'var(--radius-button, 9999px)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                {primaryCta}
              </a>
            )}
            {secondaryCta && (
              <a
                href={secondaryUrl}
                style={{
                  color: '#f5efe6',
                  padding: '0.95rem 1.5rem',
                  borderRadius: 'var(--radius-button, 9999px)',
                  border: '1px solid rgba(245, 239, 230, 0.28)',
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                {secondaryCta} →
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
