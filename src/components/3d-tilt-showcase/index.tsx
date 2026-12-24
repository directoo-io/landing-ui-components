import React, { useState } from 'react';

export interface TiltCardItem {
  title: string;
  tag?: string;
  price?: string;
  description: string;
  image?: string;
}

export interface ThreeDTiltShowcaseProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  items?: TiltCardItem[];
}

function TiltCard({ item }: { item: TiltCardItem }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  return (
    <article
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setTilt({
          rx: (0.5 - py) * 14,
          ry: (px - 0.5) * 16,
          gx: px * 100,
          gy: py * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-card, 18px)',
        backgroundColor: 'var(--brand-surface, #141210)',
        border: '1px solid var(--card-border, rgba(229, 169, 60, 0.24))',
        padding: '1.25rem',
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${tilt.active ? 1.02 : 1})`,
        transition: tilt.active ? 'transform 0.08s ease-out' : 'transform 0.35s ease-out',
        boxShadow: tilt.active
          ? '0 26px 50px rgba(0, 0, 0, 0.45)'
          : '0 10px 26px rgba(0, 0, 0, 0.2)',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic Specular Glare */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: tilt.active ? 0.22 : 0,
          transition: 'opacity 0.25s ease',
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229, 169, 60, 0.85), transparent 55%)`,
        }}
      />

      {item.image && (
        <div
          style={{
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '1rem',
            transform: 'translateZ(24px)',
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', display: 'block' }}
          />
        </div>
      )}

      <div style={{ transform: 'translateZ(32px)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
          {item.tag && (
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--brand-primary, #e5a93c)',
              }}
            >
              {item.tag}
            </span>
          )}
          {item.price && (
            <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--brand-primary, #e5a93c)' }}>
              {item.price}
            </span>
          )}
        </div>
        <h3
          style={{
            fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
            fontSize: '1.35rem',
            margin: '0 0 0.45rem 0',
            color: 'var(--section-heading-color, var(--brand-text, #faf6ee))',
          }}
        >
          {item.title}
        </h3>
        <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.55, color: 'var(--brand-muted, #b8afa3)' }}>
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function ThreeDTiltShowcase({
  eyebrow = 'Interactive 3D Plates',
  heading = 'Signature Tasting Plates',
  subtitle = 'Hover or move across each plate for interactive 3D depth & specular lighting.',
  items = [],
}: ThreeDTiltShowcaseProps) {
  return (
    <div id="menu-3d">
      <div style={{ marginBottom: '2rem', maxWidth: '680px' }}>
        {eyebrow && (
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--brand-primary, #e5a93c)',
              marginBottom: '0.5rem',
            }}
          >
            {eyebrow}
          </div>
        )}
        <h2
          style={{
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)',
            margin: '0 0 0.5rem 0',
            color: 'var(--section-heading-color, var(--brand-text, #faf6ee))',
          }}
        >
          {heading}
        </h2>
        {subtitle && <p style={{ margin: 0, color: 'var(--brand-muted, #b8afa3)', lineHeight: 1.6 }}>{subtitle}</p>}
      </div>

      <div className="platform-grid">
        {items.map((item, idx) => (
          <TiltCard key={idx} item={item} />
        ))}
      </div>
    </div>
  );
}
