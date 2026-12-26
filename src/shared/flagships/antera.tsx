import React, { useState } from 'react';
import { appendBookingLinks } from '../bookingLinks';

const AK_CSS = `
.ak-scope {
  --ak-cream: #fdfaf3;
  --ak-cream-2: #f5efe0;
  --ak-espresso: #1c1208;
  --ak-gold: #b47b2b;
  --ak-gold-light: #d6a456;
  --ak-muted: #6c5b49;
  font-family: var(--font-body, 'DM Sans', system-ui, sans-serif);
  color: var(--body-color, var(--ak-espresso));
}
.ak-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.ak-nav {
  background: var(--section-bg, rgba(253, 250, 243, 0.94));
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(28, 18, 8, 0.08);
  padding: 14px 24px;
}
.ak-nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.ak-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--heading-color, var(--ak-espresso));
}
.ak-brand img {
  height: 38px;
  width: auto;
  object-fit: contain;
}
.ak-brand-name {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.ak-links {
  display: flex;
  align-items: center;
  gap: 26px;
}
.ak-links a {
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  color: var(--body-color, var(--ak-muted));
  transition: color 0.2s ease;
}
.ak-links a:hover { color: var(--ak-gold); }
@media (max-width: 820px) {
  .ak-links { display: none; }
}
.ak-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--ak-espresso));
  color: var(--btn-text, #fdfaf3);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid rgba(180, 123, 43, 0.35);
  transition: transform 0.2s ease, background 0.2s ease;
}
.ak-btn:hover {
  transform: translateY(-1px);
  background: var(--btn-bg, var(--ak-gold));
}
.ak-hero {
  position: relative;
  padding: 48px 24px 56px;
  background: var(--section-bg, linear-gradient(135deg, #fdfaf3 0%, #f4ead6 100%));
  overflow: hidden;
}
.ak-hero-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  align-items: center;
  gap: 48px;
}
@media (max-width: 900px) {
  .ak-hero-inner { grid-template-columns: 1fr; }
}
.ak-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(180, 123, 43, 0.12);
  color: var(--ak-gold);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 20px;
}
.ak-pulse {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--ak-gold);
}
.ak-hero-h {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2.5rem, 5.2vw, 4.4rem);
  line-height: 1.05;
  font-weight: 500;
  color: var(--heading-color, var(--ak-espresso));
  margin: 0 0 18px;
}
.ak-hero-h em {
  font-style: italic;
  color: var(--ak-gold);
}
.ak-hero-sub {
  font-size: 16px;
  line-height: 1.65;
  color: var(--body-color, var(--ak-muted));
  max-width: 520px;
  margin: 0 0 28px;
}
.ak-hero-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, rgba(180, 123, 43, 0.22));
  border-radius: var(--card-radius, 20px);
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(28, 18, 8, 0.1);
}
.ak-hero-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
}
.ak-hero-card-body {
  padding: 20px 24px;
}
.ak-sec {
  padding: 80px 24px;
  background: var(--section-bg, var(--ak-cream));
}
.ak-sec-warm {
  padding: 80px 24px;
  background: var(--section-bg, var(--ak-cream-2));
}
.ak-wrap {
  max-width: 1200px;
  margin: 0 auto;
}
.ak-label {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ak-gold);
  margin-bottom: 10px;
}
.ak-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2rem, 3.8vw, 3rem);
  line-height: 1.12;
  font-weight: 500;
  color: var(--heading-color, var(--ak-espresso));
  margin: 0 0 14px;
}
.ak-title em {
  font-style: italic;
  color: var(--ak-gold);
}
.ak-grid-3 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 3), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
@media (max-width: 900px) {
  .ak-grid-3 { grid-template-columns: repeat(var(--grid-cols-md, 2), minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .ak-grid-3 { grid-template-columns: repeat(var(--grid-cols-sm, 1), minmax(0, 1fr)); }
}
.ak-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, rgba(28, 18, 8, 0.08));
  border-radius: var(--card-radius, 16px);
  padding: 24px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.ak-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 38px rgba(28, 18, 8, 0.08);
}
.ak-ftr {
  background: var(--section-bg, #120b05);
  color: #f5efe0;
  padding: 64px 24px 36px;
}
.ak-ftr-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
@media (max-width: 768px) {
  .ak-ftr-grid { grid-template-columns: 1fr; }
}
.ak-ftr a, .ak-ftr span {
  display: block;
  font-size: 14px;
  line-height: 1.8;
  color: rgba(245, 239, 224, 0.78);
  text-decoration: none;
}
.ak-ftr a:hover { color: var(--ak-gold-light); }
`;

function StyleTag() {
  return <style>{AK_CSS}</style>;
}

export function AnteraHeader(props: any) {
  const brandName = props.brandName || 'AnTeRa Kitchen & Bar';
  const baseLinks = Array.isArray(props.navLinks)
    ? props.navLinks
    : [
        { label: 'Why Direct', href: '#why' },
        { label: 'Menu', href: '#menu' },
        { label: 'Reviews', href: '#reviews' },
      ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return (
    <nav className="ak-scope ak-nav">
      <StyleTag />
      <div className="ak-nav-inner">
        <a href={props.homeUrl || '#top'} className="ak-brand">
          {props.logoUrl && <img src={props.logoUrl} alt={brandName} />}
          <span className="ak-brand-name">{brandName}</span>
        </a>
        <div className="ak-links">
          {navLinks.map((l: any, i: number) => (
            <a key={i} href={l.href || '#'}>{l.label}</a>
          ))}
        </div>
        <a href={props.ctaUrl || '#menu'} className="ak-btn">
          {props.ctaText || 'Order Direct'} →
        </a>
      </div>
    </nav>
  );
}

export function AnteraHero(props: any) {
  const headline = String(props.headline || 'Authentic Telugu\nCraft & Kitchen.');
  const lines = headline.split(/\r?\n|\\n/);
  return (
    <section className="ak-scope ak-hero">
      <StyleTag />
      <div className="ak-hero-inner">
        <div>
          <div className="ak-badge">
            <span className="ak-pulse" />
            <span>{props.eyebrow || 'Direct Kitchen Ordering'}</span>
          </div>
          <h1 className="ak-hero-h">
            {lines.map((line, i) => (
              <React.Fragment key={i}>
                {i === 0 ? <em>{line}</em> : line}
                {i < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </h1>
          <p className="ak-hero-sub">
            {props.subline || 'Freshly cooked regional classics delivered straight from our kitchen to your table.'}
          </p>
          <a href={props.ctaUrl || '#menu'} className="ak-btn">
            {props.ctaText || 'Explore Menu'} →
          </a>
        </div>
        <div className="ak-hero-card">
          {props.heroImage ? (
            <img src={props.heroImage} alt={props.cardName || 'Signature Dish'} />
          ) : (
            <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg, #2a1a0c, #5c3a1a)' }} />
          )}
          <div className="ak-hero-card-body">
            <div className="ak-serif" style={{ fontSize: '22px', fontWeight: 600, color: '#1c1208' }}>
              {props.cardName || 'AnTeRa Signature Kitchen'}
            </div>
            <div style={{ fontSize: '13.5px', color: '#6c5b49', marginTop: '4px' }}>
              {props.cardTagline || 'Zero platform markups · Freshly packed'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AnteraWhy(props: any) {
  const items = Array.isArray(props.items)
    ? props.items
    : [
        { icon: '✨', title: 'Zero Commission Fees', description: 'Every rupee goes to fresh ingredients and our kitchen team.' },
        { icon: '🔥', title: 'Cooked to Order', description: 'Prepared only after you place your order — never sitting on a shelf.' },
        { icon: '🛵', title: '30–40 Min Delivery', description: 'Dedicated kitchen dispatch straight to your doorstep.' },
      ];
  return (
    <section className="ak-scope ak-sec-warm" id="why">
      <StyleTag />
      <div className="ak-wrap">
        <div style={{ maxWidth: '640px', marginBottom: '40px' }}>
          <div className="ak-label">{props.label || 'Why Order Direct'}</div>
          <h2 className="ak-title">{props.title || 'Skip the middleman.'}</h2>
          {props.body && <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: 'var(--body-color, #6c5b49)' }}>{props.body}</p>}
        </div>
        <div className="ak-grid-3">
          {items.map((item: any, idx: number) => (
            <div key={idx} className="ak-card">
              <div style={{ fontSize: '26px', marginBottom: '12px' }}>{item.icon || '✦'}</div>
              <h3 className="ak-serif" style={{ fontSize: '22px', fontWeight: 600, margin: '0 0 8px', color: 'var(--heading-color, #1c1208)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.6, margin: 0, color: 'var(--body-color, #6c5b49)' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AnteraMenu(props: any) {
  const items = Array.isArray(props.items)
    ? props.items
    : [
        { name: 'Raju Gari Kodi Pulao', price: '₹395', category: 'Pulao', veg: false, description: 'Fragrant seeraga samba rice cooked with spiced country chicken.' },
        { name: 'Avakaya Paneer Tikka', price: '₹325', category: 'Starters', veg: true, description: 'Char-grilled cottage cheese glazed with house mango pickle spice.' },
        { name: 'Natu Kodi Fry', price: '₹410', category: 'Starters', veg: false, description: 'Slow-roasted country chicken with curry leaves and cracked pepper.' },
      ];
  const categories: string[] = ['All', ...Array.from(new Set<string>(items.map((i: any) => i.category).filter(Boolean)))];
  const [activeCat, setActiveCat] = useState('All');
  const visible = activeCat === 'All' ? items : items.filter((i: any) => i.category === activeCat);

  return (
    <section className="ak-scope ak-sec" id="menu">
      <StyleTag />
      <div className="ak-wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '36px' }}>
          <div>
            <div className="ak-label">{props.label || 'Signature Menu'}</div>
            <h2 className="ak-title" style={{ marginBottom: 0 }}>{props.title || 'Kitchen Favorites'}</h2>
          </div>
          {categories.length > 1 && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '999px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid rgba(180, 123, 43, 0.35)',
                    background: activeCat === cat ? '#1c1208' : 'transparent',
                    color: activeCat === cat ? '#fdfaf3' : '#1c1208',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="ak-grid-3">
          {visible.map((item: any, idx: number) => (
            <div key={idx} className="ak-card">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: '10px', marginBottom: '14px' }}
                  loading="lazy"
                />
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '6px' }}>
                <h3 className="ak-serif" style={{ fontSize: '21px', fontWeight: 600, margin: 0, color: 'var(--heading-color, #1c1208)' }}>
                  {item.name}
                </h3>
                {item.price && <span style={{ fontWeight: 700, fontSize: '14px', color: '#b47b2b' }}>{item.price}</span>}
              </div>
              <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--body-color, #6c5b49)', margin: 0 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AnteraTestimonials(props: any) {
  const list = Array.isArray(props.testimonials)
    ? props.testimonials
    : [
        { text: 'Best Telugu fine dining in Jubilee Hills — the pulao is unmatched.', author: 'Srinivas K.', role: 'Regular Guest', stars: 5 },
        { text: 'Direct ordering was fast and the food arrived piping hot.', author: 'Ananya M.', role: 'Verified Order', stars: 5 },
        { text: 'Warm hospitality and bold coastal flavors every single visit.', author: 'Rahul D.', role: 'Local Guide', stars: 5 },
      ];
  return (
    <section className="ak-scope ak-sec-warm" id="reviews">
      <StyleTag />
      <div className="ak-wrap">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="ak-label">{props.label || 'Guest Reviews'}</div>
          <h2 className="ak-title">What our guests <em>say.</em></h2>
        </div>
        <div className="ak-grid-3">
          {list.map((t: any, idx: number) => (
            <div key={idx} className="ak-card">
              <div style={{ fontSize: '14px', color: '#b47b2b', marginBottom: '10px' }}>
                {'★'.repeat(t.stars || 5)}
              </div>
              <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: 'var(--body-color, #1c1208)', margin: '0 0 16px' }}>
                “{t.text || t.quote}”
              </p>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#1c1208' }}>{t.author || t.name}</div>
              {t.role && <div style={{ fontSize: '12px', color: '#6c5b49' }}>{t.role}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AnteraFooter(props: any) {
  const brandName = props.brandName || 'AnTeRa Kitchen & Bar';
  const baseLinks = Array.isArray(props.navLinks)
    ? props.navLinks
    : [
        { label: 'Why Direct', href: '#why' },
        { label: 'Menu', href: '#menu' },
        { label: 'Reviews', href: '#reviews' },
      ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return (
    <footer className="ak-scope ak-ftr">
      <StyleTag />
      <div className="ak-ftr-grid">
        <div>
          <div className="ak-serif" style={{ fontSize: '26px', color: '#fdfaf3', marginBottom: '10px' }}>{brandName}</div>
          <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'rgba(245, 239, 224, 0.72)', maxWidth: '340px' }}>
            {props.tagline || 'Fresh food, zero commission, kitchen to doorstep.'}
          </p>
        </div>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#d6a456', fontWeight: 700, marginBottom: '12px' }}>
            Explore
          </div>
          {navLinks.map((l: any, i: number) => (
            <a key={i} href={l.href || '#'}>{l.label}</a>
          ))}
        </div>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#d6a456', fontWeight: 700, marginBottom: '12px' }}>
            Contact
          </div>
          {props.address && <span>{props.address}</span>}
          {props.hours && <span>{props.hours}</span>}
          {props.phone && <a href={`tel:${props.phone}`}>{props.phone}</a>}
          {props.email && <a href={`mailto:${props.email}`}>{props.email}</a>}
        </div>
      </div>
      <div style={{ maxWidth: '1200px', margin: '20px auto 0', fontSize: '12px', color: 'rgba(245, 239, 224, 0.5)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <span>{props.copyright || `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`}</span>
        <span>Powered by Directoo</span>
      </div>
    </footer>
  );
}
