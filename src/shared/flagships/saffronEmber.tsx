import React, { useState } from 'react';
import { appendBookingLinks } from '../bookingLinks';

const SE_CSS = `
.se-scope {
  --se-obsidian: #0b0a09;
  --se-charcoal: #141210;
  --se-amber: #e5a93c;
  --se-ivory: #f8f4ec;
  --se-muted: rgba(248, 244, 236, 0.68);
  font-family: var(--font-body, 'Inter', system-ui, sans-serif);
  color: var(--body-color, var(--se-ivory));
}
.se-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.se-nav {
  background: var(--section-bg, rgba(11, 10, 9, 0.92));
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(229, 169, 60, 0.16);
  padding: 14px 24px;
}
.se-nav-inner {
  max-width: 1220px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.se-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--se-ivory);
}
.se-mark {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 999px;
  border: 1px solid rgba(229, 169, 60, 0.55);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 20px;
  color: var(--se-amber);
}
.se-links {
  display: flex;
  align-items: center;
  gap: 28px;
}
.se-links a {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--se-muted);
  transition: color 0.2s ease;
}
.se-links a:hover { color: var(--se-amber); }
@media (max-width: 820px) {
  .se-links { display: none; }
}
.se-btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--se-amber));
  color: var(--btn-text, #14100b);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.2s ease, filter 0.2s ease;
}
.se-btn-gold:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
}
.se-btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: var(--btn-radius, 999px);
  background: transparent;
  color: var(--se-ivory);
  border: 1px solid rgba(248, 244, 236, 0.24);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.se-btn-ghost:hover {
  border-color: var(--se-amber);
  color: var(--se-amber);
}
.se-hero {
  position: relative;
  padding: 52px 24px 60px;
  background: var(--section-bg, radial-gradient(circle at 75% 25%, rgba(229, 169, 60, 0.14) 0%, #0b0a09 62%));
  overflow: hidden;
}
.se-hero-grid {
  max-width: 1220px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 48px;
}
@media (max-width: 900px) {
  .se-hero-grid { grid-template-columns: 1fr; }
}
.se-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--se-amber);
  margin-bottom: 18px;
}
.se-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--se-amber);
}
.se-hero-h {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2.6rem, 5.4vw, 4.7rem);
  line-height: 1.03;
  font-weight: 500;
  color: var(--heading-color, var(--se-ivory));
  margin: 0 0 20px;
}
.se-hero-h em {
  font-style: italic;
  color: var(--se-amber);
}
.se-hero-sub {
  font-size: 16px;
  line-height: 1.65;
  color: var(--body-color, var(--se-muted));
  max-width: 520px;
  margin: 0 0 28px;
}
.se-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 34px;
  padding-top: 24px;
  border-top: 1px solid rgba(248, 244, 236, 0.12);
}
.se-stat-val {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 28px;
  font-weight: 600;
  color: var(--se-amber);
}
.se-stat-lbl {
  font-size: 11.5px;
  color: var(--se-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
.se-frame {
  position: relative;
  border-radius: var(--card-radius, 22px);
  overflow: hidden;
  border: 1px solid rgba(229, 169, 60, 0.3);
  background: #141210;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55);
}
.se-frame img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  display: block;
}
.se-sec {
  padding: 84px 24px;
  background: var(--section-bg, var(--se-obsidian));
}
.se-sec-alt {
  padding: 84px 24px;
  background: var(--section-bg, #11100e);
  border-top: 1px solid rgba(248, 244, 236, 0.06);
  border-bottom: 1px solid rgba(248, 244, 236, 0.06);
}
.se-wrap {
  max-width: 1220px;
  margin: 0 auto;
}
.se-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2rem, 3.8vw, 3.1rem);
  line-height: 1.1;
  font-weight: 500;
  color: var(--heading-color, var(--se-ivory));
  margin: 0 0 14px;
}
.se-grid-3 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 3), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
@media (max-width: 900px) {
  .se-grid-3 { grid-template-columns: repeat(var(--grid-cols-md, 2), minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .se-grid-3 { grid-template-columns: repeat(var(--grid-cols-sm, 1), minmax(0, 1fr)); }
}
.se-card {
  background: var(--card-bg, var(--se-charcoal));
  border: 1px solid var(--card-border, rgba(248, 244, 236, 0.1));
  border-radius: var(--card-radius, 18px);
  padding: 24px;
  transition: transform 0.25s ease, border-color 0.25s ease;
}
.se-card:hover {
  transform: translateY(-4px);
  border-color: rgba(229, 169, 60, 0.45);
}
.se-ftr {
  background: var(--section-bg, #070605);
  color: var(--se-ivory);
  padding: 64px 24px 36px;
  border-top: 1px solid rgba(229, 169, 60, 0.18);
}
.se-ftr-grid {
  max-width: 1220px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(248, 244, 236, 0.08);
}
@media (max-width: 768px) {
  .se-ftr-grid { grid-template-columns: 1fr; }
}
.se-ftr a, .se-ftr span {
  display: block;
  font-size: 14px;
  line-height: 1.85;
  color: var(--se-muted);
  text-decoration: none;
}
.se-ftr a:hover { color: var(--se-amber); }
`;

function StyleTag() {
  return <style>{SE_CSS}</style>;
}

export function SaffronEmberHeader(props: any) {
  const brandName = props.brandName || 'Saffron & Ember';
  const baseLinks = Array.isArray(props.navLinks)
    ? props.navLinks
    : [
        { label: 'Philosophy', href: '#why' },
        { label: 'Menu', href: '#menu' },
        { label: 'Reviews', href: '#reviews' },
      ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return (
    <header className="se-scope se-nav">
      <StyleTag />
      <div className="se-nav-inner">
        <a href={props.homeUrl || '#top'} className="se-brand">
          {props.logoUrl ? (
            <img src={props.logoUrl} alt={brandName} style={{ height: '38px', objectFit: 'contain' }} />
          ) : (
            <div className="se-mark">{brandName.charAt(0)}</div>
          )}
          <div>
            <div className="se-serif" style={{ fontSize: '21px', fontWeight: 600 }}>{brandName}</div>
            {props.brandSub && (
              <div style={{ fontSize: '10.5px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#e5a93c' }}>
                {props.brandSub}
              </div>
            )}
          </div>
        </a>
        <div className="se-links">
          {navLinks.map((l: any, i: number) => (
            <a key={i} href={l.href || '#'}>{l.label}</a>
          ))}
        </div>
        <a href={props.ctaUrl || '#menu'} className="se-btn-gold">
          {props.ctaText || 'Order Direct'} →
        </a>
      </div>
    </header>
  );
}

export function SaffronEmberHero(props: any) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const headline = String(props.headline || 'Fire, Smoke &\nSaffron Craft.');
  const lines = headline.split(/\r?\n|\\n/);

  return (
    <section
      className="se-scope se-hero"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTilt({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 12,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 12,
        });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <StyleTag />
      <div className="se-hero-grid">
        <div>
          <div className="se-eyebrow">
            <span className="se-dot" />
            <span>{props.eyebrow || 'Wood-Fired Hearth · Fine Dining'}</span>
          </div>
          <h1 className="se-hero-h">
            {lines.map((line, i) => (
              <React.Fragment key={i}>
                {i === 1 ? <em>{line}</em> : line}
                {i < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </h1>
          <p className="se-hero-sub">
            {props.subline || 'Slow-fermented doughs, live oak embers, and hand-ground spices served directly from our hearth.'}
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a href={props.ctaUrl || '#menu'} className="se-btn-gold">
              {props.ctaText || 'Explore the Menu'} →
            </a>
            {props.secondaryCtaText && (
              <a href={props.secondaryCtaUrl || '#why'} className="se-btn-ghost">
                {props.secondaryCtaText}
              </a>
            )}
          </div>
          <div className="se-stats">
            <div>
              <div className="se-stat-val">{props.stat1Value || '48hr'}</div>
              <div className="se-stat-lbl">{props.stat1Label || 'Cold Fermentation'}</div>
            </div>
            <div>
              <div className="se-stat-val">{props.stat2Value || '450°C'}</div>
              <div className="se-stat-lbl">{props.stat2Label || 'Live Oak Hearth'}</div>
            </div>
            <div>
              <div className="se-stat-val">{props.stat3Value || '4.9★'}</div>
              <div className="se-stat-lbl">{props.stat3Label || 'Guest Rating'}</div>
            </div>
          </div>
        </div>
        <div
          className="se-frame"
          style={{
            transform: `perspective(1200px) rotateY(${(tilt.x * 0.55).toFixed(2)}deg) rotateX(${(-tilt.y * 0.55).toFixed(2)}deg)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          {props.heroImage ? (
            <img src={props.heroImage} alt={props.eyebrow || 'Saffron & Ember'} />
          ) : (
            <div style={{ aspectRatio: '4/5', background: 'radial-gradient(circle at 50% 40%, #3a2714, #0b0a09)' }} />
          )}
        </div>
      </div>
    </section>
  );
}

export function SaffronEmberWhy(props: any) {
  const items = Array.isArray(props.items)
    ? props.items
    : [
        { icon: '01', title: 'Live Oak Embers', description: 'Every protein and flatbread is kissed by seasoned hardwood fire.' },
        { icon: '02', title: 'Saffron & Whole Spice', description: 'Single-origin Kashmiri saffron steeped daily in warm clarified butter.' },
        { icon: '03', title: 'Zero Platform Markup', description: 'Direct kitchen dispatch guarantees peak temperature and fair pricing.' },
      ];
  return (
    <section className="se-scope se-sec" id="why">
      <StyleTag />
      <div className="se-wrap">
        <div style={{ maxWidth: '640px', marginBottom: '44px' }}>
          <div className="se-eyebrow">
            <span className="se-dot" />
            <span>{props.label || 'Our Philosophy'}</span>
          </div>
          <h2 className="se-title">{props.title || 'Crafted over live fire.'}</h2>
          {props.body && <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--body-color, rgba(248,244,236,0.68))' }}>{props.body}</p>}
        </div>
        <div className="se-grid-3">
          {items.map((item: any, idx: number) => (
            <div key={idx} className="se-card">
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', color: '#e5a93c', marginBottom: '12px' }}>
                {item.icon || `0${idx + 1}`}
              </div>
              <h3 className="se-serif" style={{ fontSize: '23px', fontWeight: 600, margin: '0 0 8px', color: 'var(--heading-color, #f8f4ec)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.65, margin: 0, color: 'var(--body-color, rgba(248,244,236,0.68))' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SaffronEmberMenu(props: any) {
  const items = Array.isArray(props.items)
    ? props.items
    : [
        { name: 'Smoked Saffron Lamb Chops', category: 'Hearth', price: '₹780', description: '48-hour marinated lamb rack finished over glowing oak embers.' },
        { name: 'Charred Burrata Kulcha', category: 'Breads', price: '₹440', description: 'Blistered sourdough flatbread topped with truffle oil and chili.' },
        { name: 'Ember-Roasted Cauliflower', category: 'Plates', price: '₹390', description: 'Tahini saffron glaze, toasted pine nuts, and pomegranate.' },
      ];
  const categories: string[] = ['All', ...Array.from(new Set<string>(items.map((i: any) => i.category).filter(Boolean)))];
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? items : items.filter((i: any) => i.category === cat);

  return (
    <section className="se-scope se-sec-alt" id="menu">
      <StyleTag />
      <div className="se-wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '40px' }}>
          <div>
            <div className="se-eyebrow">
              <span className="se-dot" />
              <span>{props.label || 'Tasting & Hearth Menu'}</span>
            </div>
            <h2 className="se-title" style={{ marginBottom: 0 }}>{props.title || 'From the Live Hearth'}</h2>
          </div>
          {categories.length > 1 && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid rgba(229, 169, 60, 0.35)',
                    background: cat === c ? '#e5a93c' : 'transparent',
                    color: cat === c ? '#14100b' : '#f8f4ec',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="se-grid-3">
          {filtered.map((item: any, idx: number) => (
            <div key={idx} className="se-card">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: '12px', marginBottom: '14px' }}
                  loading="lazy"
                />
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                <h3 className="se-serif" style={{ fontSize: '22px', fontWeight: 600, margin: 0, color: 'var(--heading-color, #f8f4ec)' }}>
                  {item.name}
                </h3>
                {item.price && <span style={{ color: '#e5a93c', fontWeight: 700, fontSize: '14px' }}>{item.price}</span>}
              </div>
              <p style={{ fontSize: '13.5px', lineHeight: 1.6, margin: 0, color: 'var(--body-color, rgba(248,244,236,0.68))' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SaffronEmberTestimonials(props: any) {
  const list = Array.isArray(props.testimonials)
    ? props.testimonials
    : [
        { text: 'The smoky depth in every dish feels like an open-fire tasting room.', author: 'Aarav V.', role: 'Dining Critic', stars: 5 },
        { text: 'Obsidian ambiance, attentive pacing, and extraordinary lamb chops.', author: 'Neha R.', role: 'Verified Guest', stars: 5 },
        { text: 'Easily one of the finest wood-fired menus in the city.', author: 'Dev K.', role: 'Local Guide', stars: 5 },
      ];
  return (
    <section className="se-scope se-sec" id="reviews">
      <StyleTag />
      <div className="se-wrap">
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="se-eyebrow" style={{ justifyContent: 'center' }}>
            <span className="se-dot" />
            <span>{props.label || 'Guest Impressions'}</span>
          </div>
          <h2 className="se-title">Voices around the hearth.</h2>
        </div>
        <div className="se-grid-3">
          {list.map((t: any, idx: number) => (
            <div key={idx} className="se-card">
              <div style={{ fontSize: '14px', color: '#e5a93c', marginBottom: '12px' }}>
                {'★'.repeat(t.stars || 5)}
              </div>
              <p style={{ fontSize: '14.5px', lineHeight: 1.65, margin: '0 0 16px', color: 'var(--body-color, #f8f4ec)' }}>
                “{t.text || t.quote}”
              </p>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#e5a93c' }}>{t.author || t.name}</div>
              {t.role && <div style={{ fontSize: '12px', color: 'rgba(248,244,236,0.56)' }}>{t.role}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SaffronEmberFooter(props: any) {
  const brandName = props.brandName || 'Saffron & Ember';
  const baseLinks = Array.isArray(props.navLinks)
    ? props.navLinks
    : [
        { label: 'Philosophy', href: '#why' },
        { label: 'Menu', href: '#menu' },
        { label: 'Reviews', href: '#reviews' },
      ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return (
    <footer className="se-scope se-ftr">
      <StyleTag />
      <div className="se-ftr-grid">
        <div>
          <div className="se-serif" style={{ fontSize: '26px', color: '#f8f4ec', marginBottom: '10px' }}>{brandName}</div>
          <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'rgba(248,244,236,0.68)', maxWidth: '340px' }}>
            {props.tagline || 'Wood-fired culinary craft & artisanal Indian dining.'}
          </p>
        </div>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#e5a93c', fontWeight: 700, marginBottom: '12px' }}>
            Navigate
          </div>
          {navLinks.map((l: any, i: number) => (
            <a key={i} href={l.href || '#'}>{l.label}</a>
          ))}
        </div>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#e5a93c', fontWeight: 700, marginBottom: '12px' }}>
            Reservations
          </div>
          {props.address && <span>{props.address}</span>}
          {props.hours && <span>{props.hours}</span>}
          {props.phone && <a href={`tel:${props.phone}`}>{props.phone}</a>}
          {props.email && <a href={`mailto:${props.email}`}>{props.email}</a>}
        </div>
      </div>
      <div style={{ maxWidth: '1220px', margin: '20px auto 0', fontSize: '12px', color: 'rgba(248,244,236,0.48)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <span>{props.copyright || `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`}</span>
        <span>Powered by Directoo</span>
      </div>
    </footer>
  );
}
