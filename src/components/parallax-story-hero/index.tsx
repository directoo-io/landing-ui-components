import React, { useEffect, useRef, useState } from 'react';

export interface ParallaxStoryHeroProps {
  eyebrow?: string;
  headline: string;
  subline?: string;
  backgroundImage?: string;
  floatingImage?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
}

export default function ParallaxStoryHero({
  eyebrow = 'Multi-Layer Depth · Fire & Sea',
  headline = 'Culinary Craft in Motion.',
  subline = 'Scroll-driven depth, open-hearth textures, and coastal ingredients plated with modern precision.',
  backgroundImage = 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=85',
  floatingImage = 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85',
  ctaLabel = 'Explore 3D Menu',
  ctaUrl = '#menu-3d',
  secondaryLabel = 'Reserve a Table',
  secondaryUrl = '/book-table',
}: ParallaxStoryHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
        setScrollOffset(progress);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--section-bg, #090807)',
        color: '#faf6ee',
        padding: '2.5rem 1.5rem 3.5rem',
      }}
    >
      {/* Background Parallax Layer */}
      {backgroundImage && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-12% 0',
            transform: `translate3d(0, ${(scrollOffset * 48).toFixed(1)}px, 0) scale(1.08)`,
            transition: 'transform 0.08s linear',
            pointerEvents: 'none',
          }}
        >
          <img
            src={backgroundImage}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.28 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(120deg, rgba(9,8,7,0.92) 0%, rgba(9,8,7,0.7) 52%, rgba(9,8,7,0.88) 100%)',
            }}
          />
        </div>
      )}

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 'var(--section-container-max-width, 1200px)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center',
        }}
      >
        {/* Midground Text Layer */}
        <div
          style={{
            transform: `translate3d(0, ${(scrollOffset * -16).toFixed(1)}px, 0)`,
            transition: 'transform 0.08s linear',
          }}
        >
          {eyebrow && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--brand-primary, #e5a93c)',
                marginBottom: '1rem',
              }}
            >
              <span>✦</span>
              <span>{eyebrow}</span>
            </div>
          )}
          <h1
            style={{
              fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
              fontSize: 'clamp(2.5rem, 5.2vw, 4.4rem)',
              lineHeight: 1.04,
              fontWeight: 500,
              margin: '0 0 1.25rem 0',
              color: '#faf6ee',
            }}
          >
            {headline}
          </h1>
          {subline && (
            <p
              style={{
                fontSize: '1.05rem',
                lineHeight: 1.65,
                color: 'rgba(250, 246, 238, 0.78)',
                maxWidth: '520px',
                margin: '0 0 1.75rem 0',
              }}
            >
              {subline}
            </p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a
              href={ctaUrl}
              style={{
                display: 'inline-block',
                padding: '0.85rem 1.75rem',
                borderRadius: '9999px',
                background: 'var(--btn-bg, #e5a93c)',
                color: 'var(--btn-text, #14100b)',
                fontWeight: 700,
                fontSize: '0.88rem',
                textDecoration: 'none',
              }}
            >
              {ctaLabel}
            </a>
            {secondaryLabel && (
              <a
                href={secondaryUrl}
                style={{
                  display: 'inline-block',
                  padding: '0.85rem 1.6rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(250, 246, 238, 0.28)',
                  color: '#faf6ee',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                }}
              >
                {secondaryLabel}
              </a>
            )}
          </div>
        </div>

        {/* Foreground Floating Parallax Object */}
        {floatingImage && (
          <div
            style={{
              transform: `translate3d(0, ${(scrollOffset * -36).toFixed(1)}px, 0)`,
              transition: 'transform 0.08s linear',
            }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid rgba(229, 169, 60, 0.35)',
                boxShadow: '0 32px 70px rgba(0, 0, 0, 0.55)',
              }}
            >
              <img
                src={floatingImage}
                alt={headline}
                style={{
                  width: '100%',
                  aspectRatio: '4 / 3',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: '14px',
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  background: 'rgba(9, 8, 7, 0.78)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(229, 169, 60, 0.4)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#e5a93c',
                }}
              >
                Parallax Depth Layer
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
