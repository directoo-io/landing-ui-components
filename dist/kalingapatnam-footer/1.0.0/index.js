import{useState as S}from"react";function f(n,i){let e=(i.basePath||"").replace(/\/$/,""),a=[...n],r=new Set(a.map(d=>d.href)),t=(d,c)=>{let p=`${e}${c}`;r.has(p)||(r.add(p),a.push({label:d,href:p}))};return i.enableTableBooking&&t("Book Table","/book-table"),i.enableCateringBooking&&t("Catering","/book-catering"),i.enableFranchiseBooking&&t("Franchise","/book-franchise"),a}import{Fragment as T,jsx as o,jsxs as s}from"react/jsx-runtime";var k=`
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
`;function x(){return o("style",{children:k})}function h(n){let i=n.brandName||"New Kalingapatnam Restaurant",e=Array.isArray(n.navLinks)?n.navLinks:[{label:"Menu",href:"#menu"},{label:"Our Story",href:"#why"},{label:"Reviews",href:"#reviews"}],a=f(e,n);return s("footer",{className:"kp-scope kp-ftr",children:[o(x,{}),s("div",{className:"kp-ftr-grid",children:[s("div",{children:[o("div",{className:"kp-serif",style:{fontSize:"26px",color:"#fbf7ee",marginBottom:"10px"},children:i}),o("p",{style:{fontSize:"14px",lineHeight:1.65,color:"rgba(243, 236, 220, 0.78)",maxWidth:"340px"},children:n.tagline||"Multi-cuisine dining rooted in coastal Andhra & Hyderabadi hospitality."})]}),s("div",{children:[o("p",{className:"kp-ftr-h",children:"Explore"}),a.map((r,t)=>o("a",{href:r.href||"#",children:r.label},t))]}),s("div",{children:[o("p",{className:"kp-ftr-h",children:"Visit"}),n.address&&o("span",{children:n.address}),n.hours&&o("span",{children:n.hours}),n.phone&&o("a",{href:`tel:${n.phone}`,children:n.phone}),n.email&&o("a",{href:`mailto:${n.email}`,children:n.email})]})]}),s("div",{style:{maxWidth:"1180px",margin:"20px auto 0",fontSize:"12px",color:"rgba(243, 236, 220, 0.55)",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"8px"},children:[o("span",{children:n.copyright||`\xA9 ${new Date().getFullYear()} ${i}. All rights reserved.`}),o("span",{children:"Powered by Directoo"})]})]})}import{jsx as v}from"react/jsx-runtime";function l(n){return v(h,{...n})}import{jsx as g}from"react/jsx-runtime";function w(n,i,e){if(!n&&!i&&!e)return;let a={};if(n&&(n.bg&&(a["--brand-bg"]=n.bg),n.surface&&(a["--brand-surface"]=n.surface,a["--card-bg"]=n.surface),n.primary&&(a["--brand-primary"]=n.primary),n.accent&&(a["--brand-accent"]=n.accent),n.text&&(a["--brand-text"]=n.text,a["--section-text-color"]=n.text),n.muted&&(a["--brand-muted"]=n.muted,a["--section-muted-color"]=n.muted),n.fontHeading&&(a["--font-heading"]=n.fontHeading,a["--font-display"]=n.fontHeading),n.fontBody&&(a["--font-body"]=n.fontBody),n.radiusCard&&(a["--radius-card"]=n.radiusCard,a["--acet-radius"]=n.radiusCard),n.radiusButton&&(a["--radius-button"]=n.radiusButton),n.containerMaxWidth&&(a["--section-container-max-width"]=n.containerMaxWidth)),e){if(e.backgroundColor&&(a["--section-bg"]=e.backgroundColor,a["--acet-bg"]=e.backgroundColor),e.containerRadius&&(a["--section-radius"]=e.containerRadius,a.borderRadius=e.containerRadius),e.containerShadow&&(a["--section-shadow"]=e.containerShadow,a.boxShadow=e.containerShadow),e.headingColor&&(a["--section-heading-color"]=e.headingColor),e.headingSize&&(a["--section-heading-size"]=e.headingSize),e.bodyColor||e.textColor){let r=e.bodyColor||e.textColor;a["--brand-text"]=r,a["--brand-muted"]=r,a["--section-text-color"]=r,a["--section-muted-color"]=r,a["--acet-muted"]=r}if(e.bodySize&&(a["--section-body-size"]=e.bodySize),e.fontFamily&&(a["--section-font-family"]=e.fontFamily,a["--font-heading"]=e.fontFamily,a["--font-body"]=e.fontFamily),e.headingWeight&&(a["--section-heading-weight"]=e.headingWeight),e.lineHeight&&(a["--section-line-height"]=e.lineHeight),e.letterSpacing&&(a["--section-letter-spacing"]=e.letterSpacing),e.cardBg&&(a["--brand-surface"]=e.cardBg,a["--card-bg"]=e.cardBg,a["--acet-surface"]=e.cardBg),e.cardBorderColor&&(a["--card-border"]=e.cardBorderColor,a["--acet-border"]=e.cardBorderColor),e.cardRadius||e.borderRadius){let r=e.cardRadius||e.borderRadius;a["--radius-card"]=r,a["--acet-radius"]=r}e.cardPadding&&(a["--card-padding"]=e.cardPadding),(e.cardShadow||e.shadow)&&(a["--card-shadow"]=e.cardShadow||e.shadow),e.buttonBg&&(a["--brand-primary"]=e.buttonBg,a["--btn-bg"]=e.buttonBg,a["--acet-primary"]=e.buttonBg),e.buttonText&&(a["--btn-text"]=e.buttonText),e.buttonRadius&&(a["--radius-button"]=e.buttonRadius)}return i&&(i.bg&&(a["--brand-surface"]=i.bg,a["--card-bg"]=i.bg,a["--acet-surface"]=i.bg),i.borderColor&&(a["--card-border"]=i.borderColor,a["--acet-border"]=i.borderColor),i.radius&&(a["--radius-card"]=i.radius,a["--acet-radius"]=i.radius),i.padding&&(a["--card-padding"]=i.padding),i.shadow&&(a["--card-shadow"]=i.shadow)),a}function b(n,i){let e=({styles:a,style:r,className:t,rootStyles:d,cardStyles:c,styleOverrides:p,...m})=>{if(!!!(a||r||t||d||c||p))return g(n,{...m});let u={...w(d,c,p),...r,...a};return g("div",{className:t,style:u,children:g(n,{...m})})};return e.displayName=i||n.displayName||n.name||"StyledComponent",e}var q=b(l);export{q as default};
//# sourceMappingURL=index.js.map
