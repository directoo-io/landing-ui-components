import React from 'react';

export interface CtaBannerProps {
  title: string;
  subtitle?: string;
  buttonLabel: string;
  buttonUrl?: string;
}

export default function CtaBanner({
  title,
  subtitle,
  buttonLabel,
  buttonUrl = '/book-table',
}: CtaBannerProps) {
  return (
    <div
      style={{
        backgroundColor: 'var(--brand-primary, #b45309)',
        color: '#ffffff',
        borderRadius: 'var(--radius-card, 1rem)',
        padding: '2.5rem 2rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
      }}
    >
      <div>
        <h2
          style={{
            margin: '0 0 0.4rem 0',
            fontFamily: 'var(--font-heading, Georgia, serif)',
            fontSize: '1.85rem',
          }}
        >
          {title}
        </h2>
        {subtitle && <p style={{ margin: 0, opacity: 0.9 }}>{subtitle}</p>}
      </div>
      <a
        href={buttonUrl}
        style={{
          backgroundColor: '#ffffff',
          color: 'var(--brand-primary, #b45309)',
          padding: '0.85rem 1.75rem',
          borderRadius: 'var(--radius-button, 9999px)',
          fontWeight: 700,
          textDecoration: 'none',
        }}
      >
        {buttonLabel}
      </a>
    </div>
  );
}
