import React, { useState } from 'react';

export interface TastingCourse {
  chapter: string;
  title: string;
  origin: string;
  pairing?: string;
  dietary?: string;
  image?: string;
}

export interface TastingMenuCoursesProps {
  eyebrow?: string;
  heading: string;
  basePrice?: string;
  pairingPrice?: string;
  courses?: TastingCourse[];
}

export default function TastingMenuCourses({
  eyebrow = 'Seasonal Chapters',
  heading,
  basePrice = '₹3,800 per guest',
  pairingPrice = '₹6,200 with Sommelier Pairing',
  courses = [],
}: TastingMenuCoursesProps) {
  const [withPairing, setWithPairing] = useState(false);
  const [dietaryFilter, setDietaryFilter] = useState('All');
  const dietaryOptions = ['All', ...Array.from(new Set(courses.map((c) => c.dietary).filter(Boolean) as string[]))];
  const visibleCourses =
    dietaryFilter === 'All' ? courses : courses.filter((c) => c.dietary === dietaryFilter);

  return (
    <div id="tasting-menu" style={{ padding: '1rem 0' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.5rem',
          marginBottom: '2.25rem',
        }}
      >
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
              fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)',
              margin: 0,
              color: 'var(--section-heading-color, var(--brand-text, #1c1917))',
            }}
          >
            {heading}
          </h2>
        </div>

        {/* Interactive Wine Pairing Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: 'var(--brand-surface, #ffffff)',
            border: '1px solid var(--card-border, rgba(0,0,0,0.12))',
            borderRadius: '1.25rem',
            padding: '0.35rem',
          }}
        >
          <button
            type="button"
            aria-pressed={!withPairing}
            onClick={() => setWithPairing(false)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-button, 9999px)',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.78rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              backgroundColor: !withPairing ? 'var(--brand-primary, #b45309)' : 'transparent',
              color: !withPairing ? '#ffffff' : 'var(--brand-text, #1c1917)',
            }}
          >
            Experience · {basePrice}
          </button>
          <button
            type="button"
            aria-pressed={withPairing}
            onClick={() => setWithPairing(true)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-button, 9999px)',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.78rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              backgroundColor: withPairing ? 'var(--brand-primary, #b45309)' : 'transparent',
              color: withPairing ? '#ffffff' : 'var(--brand-text, #1c1917)',
            }}
          >
            + Wine Pairing · {pairingPrice}
          </button>
        </div>
      </div>

      {dietaryOptions.length > 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
          {dietaryOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setDietaryFilter(opt)}
              style={{
                padding: '0.4rem 0.95rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: '1px solid var(--card-border, rgba(180,123,43,0.35))',
                backgroundColor: dietaryFilter === opt ? 'var(--brand-primary, #b45309)' : 'transparent',
                color: dietaryFilter === opt ? '#ffffff' : 'var(--brand-text, #1c1917)',
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      <div className="platform-grid">
        {visibleCourses.map((course, idx) => (
          <article
            key={idx}
            style={{
              backgroundColor: 'var(--brand-surface, #ffffff)',
              borderRadius: 'var(--radius-card, 1rem)',
              padding: '1.75rem',
              border: '1px solid var(--card-border, rgba(0,0,0,0.1))',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              {course.image && (
                <img
                  src={course.image}
                  alt={course.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                    borderRadius: '0.65rem',
                    marginBottom: '1rem',
                    display: 'block',
                  }}
                />
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-primary, #b45309)' }}>
                  COURSE {course.chapter}
                </span>
                {course.dietary && (
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-muted, #78716c)' }}>
                    {course.dietary}
                  </span>
                )}
              </div>
              <h3
                style={{
                  fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                  fontSize: '1.3rem',
                  margin: '0 0 0.5rem 0',
                  color: 'var(--section-heading-color, var(--brand-text, #1c1917))',
                }}
              >
                {course.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--brand-muted, #78716c)' }}>
                {course.origin}
              </p>
            </div>

            {withPairing && (
              <div
                style={{
                  paddingTop: '0.85rem',
                  borderTop: '1px dashed var(--card-border, rgba(128,128,128,0.28))',
                  fontSize: '0.8rem',
                  color: 'var(--brand-primary, #b45309)',
                  fontWeight: 600,
                }}
              >
                🍷 Sommelier Pairing: {course.pairing || 'Curated Reserve Pour'}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
