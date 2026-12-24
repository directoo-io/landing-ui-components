import React from 'react';

export interface KineticMarqueeStripProps {
  items?: string[];
  accentColor?: string;
}

export default function KineticMarqueeStrip({
  items = [
    'Open-Hearth Embers',
    'Line-Caught Coastal Harvest',
    'Single-Estate Saffron',
    'Zero Commission Direct Dining',
    'Sommelier Wine Pairings',
  ],
}: KineticMarqueeStripProps) {
  const repeated = [...items, ...items];

  return (
    <div
      style={{
        overflow: 'hidden',
        borderTop: '1px solid rgba(229, 169, 60, 0.2)',
        borderBottom: '1px solid rgba(229, 169, 60, 0.2)',
        background: 'var(--section-bg, #12100e)',
        padding: '0.95rem 0',
      }}
    >
      <style>{`
        @keyframes kms-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .kms-track {
          display: flex;
          width: max-content;
          gap: 2.25rem;
          animation: kms-scroll 28s linear infinite;
        }
        .kms-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .kms-track { animation: none; }
        }
      `}</style>
      <div className="kms-track">
        {repeated.map((label, idx) => (
          <span
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2.25rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#faf6ee',
              whiteSpace: 'nowrap',
            }}
          >
            <span>{label}</span>
            <span style={{ color: 'var(--brand-primary, #e5a93c)' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
