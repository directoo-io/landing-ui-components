import React, { useEffect, useRef, useState } from 'react';

export interface ScrollStoryObject {
  step: string;
  title: string;
  description: string;
  image?: string;
}

export interface ScrollObjectStoryProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  objects?: ScrollStoryObject[];
}

function AnimatedStoryObject({ obj, index }: { obj: ScrollStoryObject; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: obj.image ? '110px 1fr' : '1fr',
        gap: '1.25rem',
        alignItems: 'center',
        backgroundColor: 'var(--brand-surface, #141210)',
        border: '1px solid var(--card-border, rgba(229, 169, 60, 0.22))',
        borderRadius: 'var(--radius-card, 16px)',
        padding: '1.25rem',
        opacity: visible ? 1 : 0.2,
        transform: visible
          ? 'translate3d(0, 0, 0) scale(1)'
          : `translate3d(${index % 2 === 0 ? '24px' : '-24px'}, 28px, 0) scale(0.95)`,
        transition: 'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {obj.image && (
        <img
          src={obj.image}
          alt={obj.title}
          loading="lazy"
          style={{
            width: '110px',
            height: '110px',
            objectFit: 'cover',
            borderRadius: '12px',
            display: 'block',
          }}
        />
      )}
      <div>
        <div
          style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--brand-primary, #e5a93c)',
            marginBottom: '0.35rem',
          }}
        >
          {obj.step}
        </div>
        <h3
          style={{
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: '1.3rem',
            margin: '0 0 0.35rem 0',
            color: 'var(--section-heading-color, var(--brand-text, #faf6ee))',
          }}
        >
          {obj.title}
        </h3>
        <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55, color: 'var(--brand-muted, #b8afa3)' }}>
          {obj.description}
        </p>
      </div>
    </div>
  );
}

export default function ScrollObjectStory({
  eyebrow = 'Scroll-Driven Craft',
  heading = 'From Ember to Table',
  intro = 'Each element arrives in sequence — live-fire preparation, single-origin spice tempering, and coastal plating.',
  objects = [],
}: ScrollObjectStoryProps) {
  return (
    <div id="scroll-story" className="sos-grid">
      <style>{`
        .sos-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 2.5rem;
          align-items: start;
        }
        .sos-sticky {
          position: sticky;
          top: 100px;
        }
        @media (max-width: 820px) {
          .sos-grid { grid-template-columns: 1fr; }
          .sos-sticky { position: static; }
        }
      `}</style>

      <div className="sos-sticky">
        {eyebrow && (
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--brand-primary, #e5a93c)',
              marginBottom: '0.6rem',
            }}
          >
            {eyebrow}
          </div>
        )}
        <h2
          style={{
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: 'clamp(2rem, 3.8vw, 2.9rem)',
            lineHeight: 1.1,
            margin: '0 0 1rem 0',
            color: 'var(--section-heading-color, var(--brand-text, #faf6ee))',
          }}
        >
          {heading}
        </h2>
        {intro && (
          <p style={{ margin: 0, fontSize: '1rem', lineHeight: 1.65, color: 'var(--brand-muted, #b8afa3)' }}>
            {intro}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {objects.map((obj, idx) => (
          <AnimatedStoryObject key={idx} obj={obj} index={idx} />
        ))}
      </div>
    </div>
  );
}
