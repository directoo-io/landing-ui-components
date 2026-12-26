import N,{useState as S}from"react";import{jsx as n,jsxs as o}from"react/jsx-runtime";var x=`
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
`;function u(){return n("style",{children:x})}function p(i){let r=Array.isArray(i.testimonials)?i.testimonials:[{text:"The smoky depth in every dish feels like an open-fire tasting room.",author:"Aarav V.",role:"Dining Critic",stars:5},{text:"Obsidian ambiance, attentive pacing, and extraordinary lamb chops.",author:"Neha R.",role:"Verified Guest",stars:5},{text:"Easily one of the finest wood-fired menus in the city.",author:"Dev K.",role:"Local Guide",stars:5}];return o("section",{className:"se-scope se-sec",id:"reviews",children:[n(u,{}),o("div",{className:"se-wrap",children:[o("div",{style:{textAlign:"center",marginBottom:"44px"},children:[o("div",{className:"se-eyebrow",style:{justifyContent:"center"},children:[n("span",{className:"se-dot"}),n("span",{children:i.label||"Guest Impressions"})]}),n("h2",{className:"se-title",children:"Voices around the hearth."})]}),n("div",{className:"se-grid-3",children:r.map((e,a)=>o("div",{className:"se-card",children:[n("div",{style:{fontSize:"14px",color:"#e5a93c",marginBottom:"12px"},children:"\u2605".repeat(e.stars||5)}),o("p",{style:{fontSize:"14.5px",lineHeight:1.65,margin:"0 0 16px",color:"var(--body-color, #f8f4ec)"},children:["\u201C",e.text||e.quote,"\u201D"]}),n("div",{style:{fontSize:"13px",fontWeight:700,color:"#e5a93c"},children:e.author||e.name}),e.role&&n("div",{style:{fontSize:"12px",color:"rgba(248,244,236,0.56)"},children:e.role})]},a))})]})]})}import{jsx as v}from"react/jsx-runtime";function s(i){return v(p,{...i})}import{jsx as d}from"react/jsx-runtime";function y(i,r,e){if(!i&&!r&&!e)return;let a={};if(i&&(i.bg&&(a["--brand-bg"]=i.bg),i.surface&&(a["--brand-surface"]=i.surface,a["--card-bg"]=i.surface),i.primary&&(a["--brand-primary"]=i.primary),i.accent&&(a["--brand-accent"]=i.accent),i.text&&(a["--brand-text"]=i.text,a["--section-text-color"]=i.text),i.muted&&(a["--brand-muted"]=i.muted,a["--section-muted-color"]=i.muted),i.fontHeading&&(a["--font-heading"]=i.fontHeading,a["--font-display"]=i.fontHeading),i.fontBody&&(a["--font-body"]=i.fontBody),i.radiusCard&&(a["--radius-card"]=i.radiusCard,a["--acet-radius"]=i.radiusCard),i.radiusButton&&(a["--radius-button"]=i.radiusButton),i.containerMaxWidth&&(a["--section-container-max-width"]=i.containerMaxWidth)),e){if(e.backgroundColor&&(a["--section-bg"]=e.backgroundColor,a["--acet-bg"]=e.backgroundColor),e.containerRadius&&(a["--section-radius"]=e.containerRadius,a.borderRadius=e.containerRadius),e.containerShadow&&(a["--section-shadow"]=e.containerShadow,a.boxShadow=e.containerShadow),e.headingColor&&(a["--section-heading-color"]=e.headingColor),e.headingSize&&(a["--section-heading-size"]=e.headingSize),e.bodyColor||e.textColor){let t=e.bodyColor||e.textColor;a["--brand-text"]=t,a["--brand-muted"]=t,a["--section-text-color"]=t,a["--section-muted-color"]=t,a["--acet-muted"]=t}if(e.bodySize&&(a["--section-body-size"]=e.bodySize),e.fontFamily&&(a["--section-font-family"]=e.fontFamily,a["--font-heading"]=e.fontFamily,a["--font-body"]=e.fontFamily),e.headingWeight&&(a["--section-heading-weight"]=e.headingWeight),e.lineHeight&&(a["--section-line-height"]=e.lineHeight),e.letterSpacing&&(a["--section-letter-spacing"]=e.letterSpacing),e.cardBg&&(a["--brand-surface"]=e.cardBg,a["--card-bg"]=e.cardBg,a["--acet-surface"]=e.cardBg),e.cardBorderColor&&(a["--card-border"]=e.cardBorderColor,a["--acet-border"]=e.cardBorderColor),e.cardRadius||e.borderRadius){let t=e.cardRadius||e.borderRadius;a["--radius-card"]=t,a["--acet-radius"]=t}e.cardPadding&&(a["--card-padding"]=e.cardPadding),(e.cardShadow||e.shadow)&&(a["--card-shadow"]=e.cardShadow||e.shadow),e.buttonBg&&(a["--brand-primary"]=e.buttonBg,a["--btn-bg"]=e.buttonBg,a["--acet-primary"]=e.buttonBg),e.buttonText&&(a["--btn-text"]=e.buttonText),e.buttonRadius&&(a["--radius-button"]=e.buttonRadius)}return r&&(r.bg&&(a["--brand-surface"]=r.bg,a["--card-bg"]=r.bg,a["--acet-surface"]=r.bg),r.borderColor&&(a["--card-border"]=r.borderColor,a["--acet-border"]=r.borderColor),r.radius&&(a["--radius-card"]=r.radius,a["--acet-radius"]=r.radius),r.padding&&(a["--card-padding"]=r.padding),r.shadow&&(a["--card-shadow"]=r.shadow)),a}function b(i,r){let e=({styles:a,style:t,className:c,rootStyles:l,cardStyles:m,styleOverrides:g,...f})=>{if(!!!(a||t||c||l||m||g))return d(i,{...f});let h={...y(l,m,g),...t,...a};return d("div",{className:c,style:h,children:d(i,{...f})})};return e.displayName=r||i.displayName||i.name||"StyledComponent",e}var A=b(s);export{A as default};
//# sourceMappingURL=index.js.map
