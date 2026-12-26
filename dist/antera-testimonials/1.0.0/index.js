import N,{useState as R}from"react";import{jsx as t,jsxs as o}from"react/jsx-runtime";var u=`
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
`;function x(){return t("style",{children:u})}function f(i){let r=Array.isArray(i.testimonials)?i.testimonials:[{text:"Best Telugu fine dining in Jubilee Hills \u2014 the pulao is unmatched.",author:"Srinivas K.",role:"Regular Guest",stars:5},{text:"Direct ordering was fast and the food arrived piping hot.",author:"Ananya M.",role:"Verified Order",stars:5},{text:"Warm hospitality and bold coastal flavors every single visit.",author:"Rahul D.",role:"Local Guide",stars:5}];return o("section",{className:"ak-scope ak-sec-warm",id:"reviews",children:[t(x,{}),o("div",{className:"ak-wrap",children:[o("div",{style:{textAlign:"center",marginBottom:"40px"},children:[t("div",{className:"ak-label",children:i.label||"Guest Reviews"}),o("h2",{className:"ak-title",children:["What our guests ",t("em",{children:"say."})]})]}),t("div",{className:"ak-grid-3",children:r.map((a,e)=>o("div",{className:"ak-card",children:[t("div",{style:{fontSize:"14px",color:"#b47b2b",marginBottom:"10px"},children:"\u2605".repeat(a.stars||5)}),o("p",{style:{fontSize:"14.5px",lineHeight:1.65,color:"var(--body-color, #1c1208)",margin:"0 0 16px"},children:["\u201C",a.text||a.quote,"\u201D"]}),t("div",{style:{fontSize:"13px",fontWeight:700,color:"#1c1208"},children:a.author||a.name}),a.role&&t("div",{style:{fontSize:"12px",color:"#6c5b49"},children:a.role})]},e))})]})]})}import{jsx as k}from"react/jsx-runtime";function d(i){return k(f,{...i})}import{jsx as c}from"react/jsx-runtime";function v(i,r,a){if(!i&&!r&&!a)return;let e={};if(i&&(i.bg&&(e["--brand-bg"]=i.bg),i.surface&&(e["--brand-surface"]=i.surface,e["--card-bg"]=i.surface),i.primary&&(e["--brand-primary"]=i.primary),i.accent&&(e["--brand-accent"]=i.accent),i.text&&(e["--brand-text"]=i.text,e["--section-text-color"]=i.text),i.muted&&(e["--brand-muted"]=i.muted,e["--section-muted-color"]=i.muted),i.fontHeading&&(e["--font-heading"]=i.fontHeading,e["--font-display"]=i.fontHeading),i.fontBody&&(e["--font-body"]=i.fontBody),i.radiusCard&&(e["--radius-card"]=i.radiusCard,e["--acet-radius"]=i.radiusCard),i.radiusButton&&(e["--radius-button"]=i.radiusButton),i.containerMaxWidth&&(e["--section-container-max-width"]=i.containerMaxWidth)),a){if(a.backgroundColor&&(e["--section-bg"]=a.backgroundColor,e["--acet-bg"]=a.backgroundColor),a.containerRadius&&(e["--section-radius"]=a.containerRadius,e.borderRadius=a.containerRadius),a.containerShadow&&(e["--section-shadow"]=a.containerShadow,e.boxShadow=a.containerShadow),a.headingColor&&(e["--section-heading-color"]=a.headingColor),a.headingSize&&(e["--section-heading-size"]=a.headingSize),a.bodyColor||a.textColor){let n=a.bodyColor||a.textColor;e["--brand-text"]=n,e["--brand-muted"]=n,e["--section-text-color"]=n,e["--section-muted-color"]=n,e["--acet-muted"]=n}if(a.bodySize&&(e["--section-body-size"]=a.bodySize),a.fontFamily&&(e["--section-font-family"]=a.fontFamily,e["--font-heading"]=a.fontFamily,e["--font-body"]=a.fontFamily),a.headingWeight&&(e["--section-heading-weight"]=a.headingWeight),a.lineHeight&&(e["--section-line-height"]=a.lineHeight),a.letterSpacing&&(e["--section-letter-spacing"]=a.letterSpacing),a.cardBg&&(e["--brand-surface"]=a.cardBg,e["--card-bg"]=a.cardBg,e["--acet-surface"]=a.cardBg),a.cardBorderColor&&(e["--card-border"]=a.cardBorderColor,e["--acet-border"]=a.cardBorderColor),a.cardRadius||a.borderRadius){let n=a.cardRadius||a.borderRadius;e["--radius-card"]=n,e["--acet-radius"]=n}a.cardPadding&&(e["--card-padding"]=a.cardPadding),(a.cardShadow||a.shadow)&&(e["--card-shadow"]=a.cardShadow||a.shadow),a.buttonBg&&(e["--brand-primary"]=a.buttonBg,e["--btn-bg"]=a.buttonBg,e["--acet-primary"]=a.buttonBg),a.buttonText&&(e["--btn-text"]=a.buttonText),a.buttonRadius&&(e["--radius-button"]=a.buttonRadius)}return r&&(r.bg&&(e["--brand-surface"]=r.bg,e["--card-bg"]=r.bg,e["--acet-surface"]=r.bg),r.borderColor&&(e["--card-border"]=r.borderColor,e["--acet-border"]=r.borderColor),r.radius&&(e["--radius-card"]=r.radius,e["--acet-radius"]=r.radius),r.padding&&(e["--card-padding"]=r.padding),r.shadow&&(e["--card-shadow"]=r.shadow)),e}function h(i,r){let a=({styles:e,style:n,className:s,rootStyles:g,cardStyles:l,styleOverrides:m,...p})=>{if(!!!(e||n||s||g||l||m))return c(i,{...p});let b={...v(g,l,m),...n,...e};return c("div",{className:s,style:b,children:c(i,{...p})})};return a.displayName=r||i.displayName||i.name||"StyledComponent",a}var D=h(d);export{D as default};
//# sourceMappingURL=index.js.map
