import React, { useState } from 'react';

export interface GalleryPhoto {
  url: string;
  caption?: string;
  tag?: string;
}

export interface EditorialBentoGalleryProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  photos?: GalleryPhoto[];
}

export default function EditorialBentoGallery({
  eyebrow = 'Atmosphere & Craft',
  heading = 'Inside the Kitchen & Dining Room',
  subtitle,
  photos = [],
}: EditorialBentoGalleryProps) {
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  return (
    <div id="gallery" style={{ padding: '1rem 0' }}>
      <div style={{ marginBottom: '2rem', maxWidth: '680px' }}>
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
            fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)',
            margin: '0 0 0.5rem 0',
            color: 'var(--section-heading-color, var(--brand-text, #1c1917))',
          }}
        >
          {heading}
        </h2>
        {subtitle && (
          <p style={{ margin: 0, color: 'var(--brand-muted, #78716c)', lineHeight: 1.6 }}>{subtitle}</p>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem',
        }}
      >
        {photos.map((photo, idx) => (
          <div
            key={idx}
            role="button"
            tabIndex={0}
            onClick={() => setLightbox(photo)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightbox(photo);
              }
            }}
            style={{
              position: 'relative',
              padding: 0,
              border: '1px solid var(--card-border, rgba(128,128,128,0.16))',
              borderRadius: '16px',
              overflow: 'hidden',
              cursor: 'pointer',
              background: '#141210',
              aspectRatio: '4 / 3',
              textAlign: 'left',
            }}
          >
            <img
              src={photo.url}
              alt={photo.caption || 'Gallery photo'}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.35s ease',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(11,10,9,0.82) 0%, rgba(11,10,9,0.1) 55%, transparent 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '1rem',
                color: '#faf6ee',
              }}
            >
              {photo.tag && (
                <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#e5a93c', marginBottom: '0.2rem' }}>
                  {photo.tag}
                </span>
              )}
              {photo.caption && (
                <span style={{ fontSize: '0.92rem', fontWeight: 500 }}>{photo.caption}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(11, 10, 9, 0.88)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '860px',
              width: '100%',
              background: '#141210',
              borderRadius: '1rem',
              overflow: 'hidden',
              border: '1px solid rgba(229, 169, 60, 0.35)',
            }}
          >
            <img
              src={lightbox.url}
              alt={lightbox.caption || 'Preview'}
              style={{ width: '100%', maxHeight: '72vh', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#faf6ee' }}>
              <span>{lightbox.caption || ''}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  color: '#faf6ee',
                  border: 'none',
                  borderRadius: '9999px',
                  padding: '0.4rem 0.9rem',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
