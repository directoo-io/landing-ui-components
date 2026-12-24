import React from 'react';

export interface VisitConciergeStripProps {
  eyebrow?: string;
  heading?: string;
  address?: string;
  hours?: string;
  phone?: string;
  email?: string;
  notes?: string;
  directionsUrl?: string;
  reserveUrl?: string;
}

export default function VisitConciergeStrip({
  eyebrow = 'Visit & Concierge',
  heading = 'Plan Your Evening',
  address = 'Beach Road, Visakhapatnam',
  hours = 'Tue – Sun · 18:30 – 23:00',
  phone = '+91 891 275 4400',
  email,
  notes = 'Valet parking available · Smart casual dining attire',
  directionsUrl = 'https://maps.google.com',
  reserveUrl = '/book-table',
}: VisitConciergeStripProps) {
  return (
    <div
      id="visit"
      className="vcs-root"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.75rem',
        backgroundColor: 'var(--brand-surface, #ffffff)',
        border: '1px solid var(--card-border, rgba(128,128,128,0.16))',
        borderRadius: 'var(--radius-card, 1rem)',
        padding: '2.25rem',
      }}
    >
      <style>{`
        .vcs-details {
          display: grid;
          gap: 1rem;
          align-content: center;
          border-left: 1px solid var(--card-border, rgba(128,128,128,0.16));
          padding-left: 1.5rem;
        }
        @media (max-width: 680px) {
          .vcs-details {
            border-left: none;
            padding-left: 0;
            border-top: 1px solid var(--card-border, rgba(128,128,128,0.16));
            padding-top: 1.5rem;
          }
        }
      `}</style>
      <div>
        {eyebrow && (
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--brand-primary, #b45309)',
              marginBottom: '0.5rem',
            }}
          >
            {eyebrow}
          </div>
        )}
        <h2
          style={{
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
            margin: '0 0 1rem 0',
            color: 'var(--section-heading-color, var(--brand-text, #1c1917))',
          }}
        >
          {heading}
        </h2>
        {notes && (
          <p style={{ margin: '0 0 1.5rem 0', color: 'var(--brand-muted, #78716c)', lineHeight: 1.6, fontSize: '0.95rem' }}>
            {notes}
          </p>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a
            href={reserveUrl}
            style={{
              display: 'inline-block',
              background: 'var(--btn-bg, var(--brand-primary, #b45309))',
              color: 'var(--btn-text, #ffffff)',
              padding: '0.8rem 1.5rem',
              borderRadius: 'var(--radius-button, 9999px)',
              fontWeight: 600,
              fontSize: '0.85rem',
              textDecoration: 'none',
            }}
          >
            Reserve a Table
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              border: '1px solid var(--card-border, rgba(128,128,128,0.3))',
              color: 'var(--brand-text, #1c1917)',
              padding: '0.8rem 1.5rem',
              borderRadius: 'var(--radius-button, 9999px)',
              fontWeight: 600,
              fontSize: '0.85rem',
              textDecoration: 'none',
            }}
          >
            Get Directions ↗
          </a>
        </div>
      </div>

      <div className="vcs-details">
        <div>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-muted, #78716c)', marginBottom: '0.2rem' }}>
            Location
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--brand-text, #1c1917)' }}>{address}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-muted, #78716c)', marginBottom: '0.2rem' }}>
            Hours
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--brand-text, #1c1917)' }}>{hours}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-muted, #78716c)', marginBottom: '0.2rem' }}>
            Concierge
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.95rem' }}>
            {phone && (
              <a href={`tel:${phone}`} style={{ color: 'var(--brand-primary, #b45309)', fontWeight: 600, textDecoration: 'none' }}>
                {phone}
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} style={{ color: 'var(--brand-text, #1c1917)', textDecoration: 'none' }}>
                {email}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
