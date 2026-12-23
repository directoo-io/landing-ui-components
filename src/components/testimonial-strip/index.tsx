import React from 'react';

export interface TestimonialItem {
  author: string;
  quote: string;
  role?: string;
}

export interface TestimonialStripProps {
  heading: string;
  reviews?: TestimonialItem[];
}

export default function TestimonialStrip({ heading, reviews = [] }: TestimonialStripProps) {
  return (
    <div>
      <h2
        style={{
          fontFamily: 'var(--font-heading, Georgia, serif)',
          fontSize: '2rem',
          margin: '0 0 1.5rem 0',
          color: 'var(--brand-text, #1c1917)',
        }}
      >
        {heading}
      </h2>
      <div className="platform-grid">
        {reviews.map((rev, idx) => (
          <blockquote
            key={idx}
            style={{
              margin: 0,
              backgroundColor: 'var(--brand-surface, #ffffff)',
              borderRadius: 'var(--radius-card, 1rem)',
              padding: '1.5rem',
              border: '1px solid color-mix(in srgb, var(--brand-text, #1c1917) 10%, transparent)',
            }}
          >
            <p style={{ margin: '0 0 1rem 0', fontStyle: 'italic', lineHeight: 1.6, color: 'var(--brand-text, #1c1917)' }}>
              "{rev.quote}"
            </p>
            <footer style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--brand-primary, #b45309)' }}>
              {rev.author}
              {rev.role ? <span style={{ color: 'var(--brand-muted, #78716c)', fontWeight: 400 }}> — {rev.role}</span> : null}
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
