import React, { useEffect, useState } from 'react';

export interface StickyReserveBarProps {
  brandName?: string;
  statusText?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  phone?: string;
}

export default function StickyReserveBar({
  brandName = 'Saffron & Coast',
  statusText = 'Open Tonight · 18:30 – 23:00',
  ctaLabel = 'Reserve a Table',
  ctaUrl = '/book-table',
  phone,
}: StickyReserveBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let footerInView = false;
    const footers = document.querySelectorAll('footer');
    const footerEl =
      document.querySelector('[data-slot="footer"]') ||
      (footers.length > 0 ? footers[footers.length - 1] : null);

    const updateVisibility = () => {
      setVisible(window.scrollY > 260 && !footerInView);
    };

    const observer =
      footerEl && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              footerInView = entries.some((entry) => entry.isIntersecting);
              updateVisibility();
            },
            { threshold: 0.05 },
          )
        : null;

    if (observer && footerEl) {
      observer.observe(footerEl);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      observer?.disconnect();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '18px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 60,
        width: 'min(92vw, 660px)',
        background: 'rgba(17, 15, 13, 0.9)',
        backdropFilter: 'blur(14px)',
        border: '1px solid rgba(229, 169, 60, 0.35)',
        borderRadius: '9999px',
        padding: '0.55rem 0.65rem 0.55rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
        color: '#faf6ee',
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {brandName}
        </div>
        <div style={{ fontSize: '0.7rem', color: 'rgba(250, 246, 238, 0.7)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {statusText}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
        {phone && (
          <a
            href={`tel:${phone}`}
            style={{
              padding: '0.55rem 0.95rem',
              borderRadius: '9999px',
              border: '1px solid rgba(250, 246, 238, 0.25)',
              color: '#faf6ee',
              fontSize: '0.78rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Call
          </a>
        )}
        <a
          href={ctaUrl}
          style={{
            padding: '0.55rem 1.15rem',
            borderRadius: '9999px',
            backgroundColor: 'var(--brand-primary, #e5a93c)',
            color: '#14100b',
            fontSize: '0.78rem',
            fontWeight: 700,
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  );
}
