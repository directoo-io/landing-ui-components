import{useState as N}from"react";import{Fragment as z,jsx as n,jsxs as i}from"react/jsx-runtime";var h=`
.kp-scope {
  --kp-maroon: #4a0e14;
  --kp-maroon-deep: #2b070b;
  --kp-ivory: #fbf7ee;
  --kp-ivory-2: #f3ecdc;
  --kp-gold: #c89d54;
  --kp-gold-soft: rgba(200, 157, 84, 0.28);
  --kp-ink: #1f1410;
  --kp-muted: #6b564a;
  font-family: var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif);
  color: var(--body-color, var(--kp-ink));
}
.kp-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.kp-hd {
  background: var(--section-bg, var(--kp-ivory));
  border-bottom: 1px solid rgba(74, 14, 20, 0.14);
  color: var(--heading-color, var(--kp-maroon));
}
.kp-hd-row {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px 10px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
}
.kp-hd-where {
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--body-color, var(--kp-muted));
  font-weight: 600;
}
.kp-hd-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--heading-color, var(--kp-maroon));
}
.kp-hd-logo img {
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 999px;
}
.kp-hd-brand {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.kp-hd-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
}
.kp-hd-since {
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--kp-gold);
  font-weight: 600;
}
.kp-hd-nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 28px;
  padding: 10px 24px 14px;
  border-top: 1px solid rgba(74, 14, 20, 0.08);
}
.kp-hd-nav a {
  font-size: 11.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--body-color, var(--kp-ink));
  font-weight: 600;
  transition: color 0.2s ease;
}
.kp-hd-nav a:hover {
  color: var(--kp-maroon);
}
.kp-hd-burger {
  display: none;
  background: transparent;
  border: 1px solid rgba(74, 14, 20, 0.25);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 16px;
  line-height: 1;
  color: var(--heading-color, var(--kp-maroon));
  cursor: pointer;
}
.kp-hd-mobile-drawer {
  display: none;
  padding: 12px 24px 16px;
  border-top: 1px solid rgba(74, 14, 20, 0.08);
  flex-direction: column;
  gap: 10px;
}
.kp-hd-mobile-drawer a {
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--body-color, var(--kp-ink));
  font-weight: 600;
  padding: 6px 0;
}
@media (max-width: 720px) {
  .kp-hd-nav { display: none; }
  .kp-hd-since { display: none; }
  .kp-hd-burger { display: inline-flex; align-items: center; justify-content: center; }
  .kp-hd-mobile-drawer.is-open { display: flex; }
}
.kp-btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--kp-gold));
  color: var(--btn-text, #1f1410);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  border: 1px solid rgba(200, 157, 84, 0.6);
  transition: transform 0.2s ease, filter 0.2s ease;
}
.kp-btn-gold:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}
.kp-btn-wine {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 26px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--kp-maroon));
  color: var(--btn-text, var(--kp-ivory));
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.2s ease, filter 0.2s ease;
}
.kp-btn-wine:hover {
  transform: translateY(-1px);
  filter: brightness(1.12);
}
.kp-hero {
  position: relative;
  min-height: clamp(440px, 64vh, 620px);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
  padding: 56px 24px;
  background: var(--section-bg, radial-gradient(circle at 50% 30%, #64151e 0%, var(--kp-maroon-deep) 78%));
  color: #fbf7ee;
}
.kp-hero-bg {
  position: absolute;
  inset: 0;
  opacity: 0.34;
  pointer-events: none;
}
.kp-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.kp-gilt-frame {
  position: absolute;
  inset: 22px;
  border: 1px solid var(--kp-gold-soft);
  pointer-events: none;
}
.kp-gilt-frame::after {
  content: '';
  position: absolute;
  inset: 6px;
  border: 1px solid rgba(200, 157, 84, 0.14);
}
.kp-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 780px;
  margin: 0 auto;
}
.kp-eyebrow {
  font-size: 11.5px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--kp-gold);
  font-weight: 600;
  margin: 0 0 18px;
}
.kp-hero-h {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2.6rem, 6vw, 4.9rem);
  line-height: 1.04;
  font-weight: 500;
  margin: 0 0 22px;
  color: var(--heading-color, #fbf7ee);
}
.kp-hero-h em {
  font-style: italic;
  color: var(--kp-gold);
}
.kp-hero-sub {
  font-size: 16.5px;
  line-height: 1.68;
  color: var(--body-color, rgba(251, 247, 238, 0.84));
  max-width: 560px;
  margin: 0 auto 32px;
}
.kp-sec {
  padding: 80px 24px;
  background: var(--section-bg, var(--kp-ivory));
}
.kp-sec-alt {
  padding: 80px 24px;
  background: var(--section-bg, var(--kp-ivory-2));
}
.kp-wrap {
  max-width: 1180px;
  margin: 0 auto;
}
.kp-sec-head {
  margin-bottom: 44px;
}
.kp-sec-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2rem, 4vw, 3.1rem);
  line-height: 1.1;
  font-weight: 500;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 12px;
}
.kp-sec-body {
  font-size: 15.5px;
  line-height: 1.65;
  color: var(--body-color, var(--kp-muted));
  max-width: 640px;
  margin: 0;
}
.kp-grid-4 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 4), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
.kp-grid-3 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 3), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
@media (max-width: 960px) {
  .kp-grid-4, .kp-grid-3 {
    grid-template-columns: repeat(var(--grid-cols-md, 2), minmax(0, 1fr));
  }
  .kp-hd-row {
    grid-template-columns: 1fr auto;
  }
  .kp-hd-where { display: none; }
}
@media (max-width: 600px) {
  .kp-grid-4, .kp-grid-3 {
    grid-template-columns: repeat(var(--grid-cols-sm, 1), minmax(0, 1fr));
  }
}
.kp-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, rgba(74, 14, 20, 0.12));
  border-radius: var(--card-radius, 12px);
  padding: 20px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.kp-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(43, 7, 11, 0.08);
}
.kp-dish-img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 14px;
  background: #ede4d2;
}
.kp-dish-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 22px;
  font-weight: 600;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 6px;
}
.kp-dish-desc {
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--body-color, var(--kp-muted));
  margin: 0 0 12px;
}
.kp-dish-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: var(--kp-maroon);
}
.kp-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  margin-right: 6px;
  background: #2f7d47;
}
.kp-dot.nv {
  background: #9e2a2b;
}
.kp-quote-hero {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 44px;
}
.kp-quote-hero blockquote {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  font-style: italic;
  line-height: 1.35;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 14px;
}
.kp-ftr {
  background: var(--section-bg, #23070a);
  color: #f3ecdc;
  padding: 64px 24px 36px;
  border-top: 2px solid var(--kp-gold);
}
.kp-ftr-grid {
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 36px;
  border-bottom: 1px solid rgba(200, 157, 84, 0.22);
}
@media (max-width: 768px) {
  .kp-ftr-grid { grid-template-columns: 1fr; }
}
.kp-ftr-h {
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--kp-gold);
  margin: 0 0 14px;
  font-weight: 700;
}
.kp-ftr a, .kp-ftr span {
  display: block;
  font-size: 14px;
  line-height: 1.8;
  color: rgba(243, 236, 220, 0.8);
  text-decoration: none;
}
.kp-ftr a:hover { color: var(--kp-gold); }
`;function u(){return n("style",{children:h})}function m(e){let a=Array.isArray(e.testimonials)?e.testimonials:[{quote:"The dum biryani has that unmistakable homemade aroma \u2014 every grain separate and rich.",name:"Karthik R.",role:"Google Review"},{quote:"Warm service and coastal starters that taste genuinely authentic.",name:"Meenakshi S.",role:"Local Guide"},{quote:"Our go-to spot for weekend family dinners in Manikonda.",name:"Vikram N.",role:"Verified Guest"}],r=a[0],o=a.slice(1);return i("section",{className:"kp-scope kp-sec-alt",id:"reviews",children:[n(u,{}),i("div",{className:"kp-wrap",children:[r&&i("figure",{className:"kp-quote-hero",children:[n("p",{className:"kp-eyebrow",children:e.label||"From Our Guests \xB7 \u0C05\u0C24\u0C3F\u0C25\u0C41\u0C32 \u0C2E\u0C3E\u0C1F"}),i("blockquote",{children:["\u201C",r.quote||r.text,"\u201D"]}),n("figcaption",{style:{fontSize:"13px",fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:"#6b564a"},children:r.name||r.author})]}),o.length>0&&n("div",{className:"kp-grid-3",children:o.map((t,s)=>i("figure",{className:"kp-card",style:{margin:0},children:[i("p",{style:{fontSize:"14.5px",lineHeight:1.6,margin:"0 0 12px",color:"var(--body-color, #1f1410)"},children:["\u201C",t.quote||t.text,"\u201D"]}),n("figcaption",{style:{fontSize:"12px",fontWeight:700,color:"#4a0e14"},children:t.name||t.author})]},s))})]})]})}import{jsx as x}from"react/jsx-runtime";function p(e){return x(m,{...e})}import{jsx as d}from"react/jsx-runtime";function b(e){if(!e)return;let a={};return e.bg&&(a["--brand-bg"]=e.bg),e.surface&&(a["--brand-surface"]=e.surface),e.primary&&(a["--brand-primary"]=e.primary),e.accent&&(a["--brand-accent"]=e.accent),e.text&&(a["--brand-text"]=e.text),e.muted&&(a["--brand-muted"]=e.muted),e.fontHeading&&(a["--font-heading"]=e.fontHeading,a["--font-display"]=e.fontHeading),e.fontBody&&(a["--font-body"]=e.fontBody),e.radiusCard&&(a["--radius-card"]=e.radiusCard),e.radiusButton&&(a["--radius-button"]=e.radiusButton),e.containerMaxWidth&&(a["--section-container-max-width"]=e.containerMaxWidth),a}function g(e,a){let r=({styles:o,style:t,className:s,rootStyles:l,...c})=>{if(!!!(o||t||s||l))return d(e,{...c});let f={...b(l),...t,...o};return d("div",{className:s,style:f,children:d(e,{...c})})};return r.displayName=a||e.displayName||e.name||"StyledComponent",r}var H=g(p);export{H as default};
//# sourceMappingURL=index.js.map
