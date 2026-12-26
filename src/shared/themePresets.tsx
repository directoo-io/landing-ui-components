import React from 'react';
import { appendBookingLinks, type BookingNavProps } from './bookingLinks';

export interface ThemePresetSpec {
  id: string;
  label: string;
  bg: string;
  surface: string;
  primary: string;
  accent: string;
  text: string;
  muted: string;
  fontHeading: string;
  fontBody: string;
}

export const THEME_PRESETS: Record<string, ThemePresetSpec> = {
  antera: {
    id: 'antera',
    label: 'AnTeRa (Warm Cream & Gold)',
    bg: '#fdfaf3',
    surface: '#ffffff',
    primary: '#1c4b27',
    accent: '#c9a227',
    text: '#1e1814',
    muted: '#6b5e54',
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  'saffron-ember': {
    id: 'saffron-ember',
    label: 'Saffron & Ember (Dark Fine Dining)',
    bg: '#0f0b09',
    surface: '#1b1410',
    primary: '#d97706',
    accent: '#f59e0b',
    text: '#f6eddc',
    muted: '#b8a99a',
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  kalingapatnam: {
    id: 'kalingapatnam',
    label: 'New Kalingapatnam (Heritage Maroon & Gold)',
    bg: '#f7f1e5',
    surface: '#ffffff',
    primary: '#6b1d2f',
    accent: '#d9b45f',
    text: '#231618',
    muted: '#6d585a',
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Jost', system-ui, sans-serif",
  },
  'le-tosoro': {
    id: 'le-tosoro',
    label: 'Le Tosoro (Artisanal Espresso)',
    bg: '#faf5ee',
    surface: '#ffffff',
    primary: '#4a2c18',
    accent: '#c88a4b',
    text: '#2a1810',
    muted: '#6d5548',
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  seadock: {
    id: 'seadock',
    label: 'Seadock (Coastal Navy & Gold)',
    bg: '#081826',
    surface: '#0e2439',
    primary: '#e0b251',
    accent: '#2ea3b7',
    text: '#f3f7fa',
    muted: '#9eb5c7',
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  maryadaramanna: {
    id: 'maryadaramanna',
    label: 'Maryadaramanna (Royal Crimson)',
    bg: '#fff8f0',
    surface: '#ffffff',
    primary: '#b91c1c',
    accent: '#d97706',
    text: '#1c1917',
    muted: '#57534e',
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  'refined-one': {
    id: 'refined-one',
    label: '4M Biryani House (Modern Dark)',
    bg: '#111827',
    surface: '#1f2937',
    primary: '#f59e0b',
    accent: '#10b981',
    text: '#f9fafb',
    muted: '#9ca3af',
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Inter', system-ui, sans-serif",
  },
};

export function ThemedHeader({
  themeKey,
  brandName = 'Restaurant Brand',
  tagline,
  ctaLabel = 'Order Now',
  ctaUrl = '#menu',
  homeUrl,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking,
}: {
  themeKey: string;
  brandName?: string;
  tagline?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  homeUrl?: string;
} & BookingNavProps) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  const bookingLinks = appendBookingLinks([], {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking,
  });
  return (
    <header
      style={{
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        borderBottom: `1px solid color-mix(in srgb, ${t.text} 12%, transparent)`,
        padding: '1rem 1.5rem',
        fontFamily: `var(--section-font-family, ${t.fontBody})`,
      }}
    >
      <div
        style={{
          maxWidth: 'var(--section-container-max-width, 1200px)',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <a href={homeUrl || '#top'} style={{ textDecoration: 'none', color: 'inherit' }}>
          <div
            style={{
              fontFamily: `var(--section-font-family, ${t.fontHeading})`,
              fontSize: '1.4rem',
              fontWeight: 700,
              color: `var(--section-heading-color, ${t.primary})`,
            }}
          >
            {brandName}
          </div>
          {tagline && <div style={{ fontSize: '0.75rem', color: t.muted }}>{tagline}</div>}
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          {bookingLinks.length > 0 && (
            <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {bookingLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  style={{
                    color: `var(--brand-text, ${t.text})`,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    opacity: 0.85,
                  }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}
          <a
            href={ctaUrl}
            style={{
              background: `var(--btn-bg, ${t.primary})`,
              color: `var(--btn-text, #ffffff)`,
              padding: '0.6rem 1.25rem',
              borderRadius: 'var(--radius-button, 9999px)',
              fontSize: '0.85rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </header>
  );
}

export function ThemedHero({
  themeKey,
  eyebrow,
  headline = 'Crafted with Heritage & Passion',
  subline = 'Authentic dishes prepared fresh every day.',
  ctaText = 'Explore Menu',
  ctaUrl = '#menu',
  heroImage,
}: {
  themeKey: string;
  eyebrow?: string;
  headline?: string;
  subline?: string;
  ctaText?: string;
  ctaUrl?: string;
  heroImage?: string;
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return (
    <section
      style={{
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: '4.5rem 1.5rem',
        fontFamily: `var(--section-font-family, ${t.fontBody})`,
      }}
    >
      <div
        style={{
          maxWidth: 'var(--section-container-max-width, 1200px)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: heroImage ? 'repeat(auto-fit, minmax(280px, 1fr))' : '1fr',
          gap: '2.5rem',
          alignItems: 'center',
        }}
      >
        <div>
          {eyebrow && (
            <span
              style={{
                display: 'inline-block',
                padding: '0.3rem 0.85rem',
                borderRadius: 'var(--radius-button, 9999px)',
                background: `color-mix(in srgb, ${t.accent} 20%, transparent)`,
                color: t.primary,
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}
            >
              {eyebrow}
            </span>
          )}
          <h1
            style={{
              fontFamily: `var(--section-font-family, ${t.fontHeading})`,
              fontSize: 'var(--section-heading-size, clamp(2.25rem, 5vw, 3.75rem))',
              fontWeight: 'var(--section-heading-weight, 700)' as any,
              lineHeight: 1.08,
              margin: '0 0 1rem 0',
              color: `var(--section-heading-color, ${t.text})`,
            }}
          >
            {headline}
          </h1>
          {subline && (
            <p
              style={{
                fontSize: 'var(--section-body-size, 1.08rem)',
                lineHeight: 1.65,
                color: `var(--brand-muted, ${t.muted})`,
                maxWidth: '600px',
                margin: '0 0 1.75rem 0',
              }}
            >
              {subline}
            </p>
          )}
          {ctaText && (
            <a
              href={ctaUrl}
              style={{
                display: 'inline-block',
                background: `var(--btn-bg, ${t.primary})`,
                color: `var(--btn-text, #ffffff)`,
                padding: '0.85rem 1.85rem',
                borderRadius: 'var(--radius-button, 9999px)',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              {ctaText}
            </a>
          )}
        </div>
        {heroImage && (
          <div style={{ borderRadius: 'var(--radius-card, 1rem)', overflow: 'hidden' }}>
            <img src={heroImage} alt={headline} style={{ width: '100%', height: '360px', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
      </div>
    </section>
  );
}

export function ThemedWhyUs({
  themeKey,
  label = 'Why Choose Us',
  title = 'Our Culinary Promise',
  cards = [],
}: {
  themeKey: string;
  label?: string;
  title?: string;
  cards?: Array<{ icon?: string; title: string; description?: string; desc?: string }>;
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return (
    <section
      style={{
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: '4rem 1.5rem',
        fontFamily: `var(--section-font-family, ${t.fontBody})`,
      }}
    >
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: t.accent, marginBottom: '0.5rem' }}>
          {label}
        </div>
        <h2
          style={{
            fontFamily: `var(--section-font-family, ${t.fontHeading})`,
            fontSize: '2.1rem',
            margin: '0 0 2rem 0',
            color: `var(--section-heading-color, ${t.text})`,
          }}
        >
          {title}
        </h2>
        <div className="platform-grid">
          {cards.map((c, idx) => (
            <article
              key={idx}
              style={{
                background: `var(--brand-surface, ${t.surface})`,
                borderRadius: 'var(--radius-card, 1rem)',
                padding: '1.5rem',
                border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`,
              }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{c.icon || '✦'}</div>
              <h3 style={{ margin: '0 0 0.5rem 0', fontFamily: t.fontHeading, fontSize: '1.25rem' }}>{c.title}</h3>
              <p style={{ margin: 0, color: t.muted, fontSize: '0.95rem', lineHeight: 1.55 }}>{c.description || c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ThemedMenu({
  themeKey,
  heading = 'Signature Menu',
  subtitle,
  items = [],
}: {
  themeKey: string;
  heading?: string;
  subtitle?: string;
  items?: Array<{ title?: string; name?: string; description?: string; desc?: string; price?: string }>;
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return (
    <section
      id="menu"
      style={{
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: '4rem 1.5rem',
        fontFamily: `var(--section-font-family, ${t.fontBody})`,
      }}
    >
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: `var(--section-font-family, ${t.fontHeading})`,
            fontSize: '2.1rem',
            margin: '0 0 0.5rem 0',
            color: `var(--section-heading-color, ${t.text})`,
          }}
        >
          {heading}
        </h2>
        {subtitle && <p style={{ margin: '0 0 2rem 0', color: t.muted }}>{subtitle}</p>}
        <div className="platform-grid">
          {items.map((item, idx) => (
            <article
              key={idx}
              style={{
                background: `var(--brand-surface, ${t.surface})`,
                borderRadius: 'var(--radius-card, 1rem)',
                padding: '1.5rem',
                border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '0.5rem' }}>
                <h3 style={{ margin: 0, fontFamily: t.fontHeading, fontSize: '1.2rem' }}>{item.title || item.name}</h3>
                {item.price && <span style={{ fontWeight: 700, color: t.primary }}>{item.price}</span>}
              </div>
              <p style={{ margin: 0, color: t.muted, fontSize: '0.92rem', lineHeight: 1.55 }}>{item.description || item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ThemedTestimonials({
  themeKey,
  heading = 'Guest Reviews',
  reviews = [],
}: {
  themeKey: string;
  heading?: string;
  reviews?: Array<{ author?: string; quote?: string; text?: string; role?: string }>;
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return (
    <section
      style={{
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: '4rem 1.5rem',
        fontFamily: `var(--section-font-family, ${t.fontBody})`,
      }}
    >
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: `var(--section-font-family, ${t.fontHeading})`,
            fontSize: '2.1rem',
            margin: '0 0 2rem 0',
            color: `var(--section-heading-color, ${t.text})`,
          }}
        >
          {heading}
        </h2>
        <div className="platform-grid">
          {reviews.map((r, idx) => (
            <blockquote
              key={idx}
              style={{
                margin: 0,
                background: `var(--brand-surface, ${t.surface})`,
                borderRadius: 'var(--radius-card, 1rem)',
                padding: '1.5rem',
                border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`,
              }}
            >
              <p style={{ margin: '0 0 1rem 0', fontStyle: 'italic', lineHeight: 1.6 }}>“{r.quote || r.text}”</p>
              <footer style={{ fontSize: '0.85rem', fontWeight: 700, color: t.primary }}>
                {r.author || 'Guest'} {r.role ? <span style={{ color: t.muted, fontWeight: 400 }}>— {r.role}</span> : null}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ThemedFooter({
  themeKey,
  brandName = 'Restaurant Brand',
  copyright = '© 2026 All rights reserved.',
  address,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking,
}: {
  themeKey: string;
  brandName?: string;
  copyright?: string;
  address?: string;
} & BookingNavProps) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  const bookingLinks = appendBookingLinks([], {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking,
  });
  return (
    <footer
      style={{
        background: `var(--section-bg, ${t.surface})`,
        color: `var(--brand-text, ${t.text})`,
        padding: '2.5rem 1.5rem',
        borderTop: `1px solid color-mix(in srgb, ${t.text} 12%, transparent)`,
        fontFamily: `var(--section-font-family, ${t.fontBody})`,
      }}
    >
      <div
        style={{
          maxWidth: 'var(--section-container-max-width, 1200px)',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.88rem',
        }}
      >
        <div>
          <strong style={{ fontFamily: t.fontHeading, fontSize: '1.1rem', color: t.primary }}>{brandName}</strong>
          <div style={{ color: t.muted, marginTop: '0.25rem' }}>{copyright}</div>
        </div>
        {bookingLinks.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {bookingLinks.map((l) => (
              <a key={l.href} href={l.href} style={{ color: t.muted, textDecoration: 'none' }}>
                {l.label}
              </a>
            ))}
          </div>
        )}
        {address && <div style={{ color: t.muted }}>{address}</div>}
      </div>
    </footer>
  );
}
