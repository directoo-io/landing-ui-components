import N,{useState as k}from"react";import{jsx as r,jsxs as t}from"react/jsx-runtime";var v=`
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
`;function x(){return r("style",{children:v})}function p(e){let a=e.brandName||"Saffron & Ember",n=Array.isArray(e.navLinks)?e.navLinks:[{label:"Philosophy",href:"#why"},{label:"Menu",href:"#menu"},{label:"Reviews",href:"#reviews"}];return t("footer",{className:"se-scope se-ftr",children:[r(x,{}),t("div",{className:"se-ftr-grid",children:[t("div",{children:[r("div",{className:"se-serif",style:{fontSize:"26px",color:"#f8f4ec",marginBottom:"10px"},children:a}),r("p",{style:{fontSize:"14px",lineHeight:1.65,color:"rgba(248,244,236,0.68)",maxWidth:"340px"},children:e.tagline||"Wood-fired culinary craft & artisanal Indian dining."})]}),t("div",{children:[r("div",{style:{fontSize:"11px",letterSpacing:"0.18em",textTransform:"uppercase",color:"#e5a93c",fontWeight:700,marginBottom:"12px"},children:"Navigate"}),n.map((i,s)=>r("a",{href:i.href||"#",children:i.label},s))]}),t("div",{children:[r("div",{style:{fontSize:"11px",letterSpacing:"0.18em",textTransform:"uppercase",color:"#e5a93c",fontWeight:700,marginBottom:"12px"},children:"Reservations"}),e.address&&r("span",{children:e.address}),e.hours&&r("span",{children:e.hours}),e.phone&&r("a",{href:`tel:${e.phone}`,children:e.phone}),e.email&&r("a",{href:`mailto:${e.email}`,children:e.email})]})]}),t("div",{style:{maxWidth:"1220px",margin:"20px auto 0",fontSize:"12px",color:"rgba(248,244,236,0.48)",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"8px"},children:[r("span",{children:e.copyright||`\xA9 ${new Date().getFullYear()} ${a}. All rights reserved.`}),r("span",{children:"Powered by Directoo"})]})]})}import{jsx as b}from"react/jsx-runtime";function o(e){return b(p,{...e})}import{jsx as d}from"react/jsx-runtime";function h(e){if(!e)return;let a={};return e.bg&&(a["--brand-bg"]=e.bg),e.surface&&(a["--brand-surface"]=e.surface),e.primary&&(a["--brand-primary"]=e.primary),e.accent&&(a["--brand-accent"]=e.accent),e.text&&(a["--brand-text"]=e.text),e.muted&&(a["--brand-muted"]=e.muted),e.fontHeading&&(a["--font-heading"]=e.fontHeading,a["--font-display"]=e.fontHeading),e.fontBody&&(a["--font-body"]=e.fontBody),e.radiusCard&&(a["--radius-card"]=e.radiusCard),e.radiusButton&&(a["--radius-button"]=e.radiusButton),e.containerMaxWidth&&(a["--section-container-max-width"]=e.containerMaxWidth),a}function f(e,a){let n=({styles:i,style:s,className:l,rootStyles:c,...m})=>{if(!!!(i||s||l||c))return d(e,{...m});let g={...h(c),...s,...i};return d("div",{className:l,style:g,children:d(e,{...m})})};return n.displayName=a||e.displayName||e.name||"StyledComponent",n}var A=f(o);export{A as default};
//# sourceMappingURL=index.js.map
