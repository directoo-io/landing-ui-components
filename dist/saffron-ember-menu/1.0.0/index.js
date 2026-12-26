import S,{useState as x}from"react";import{jsx as o,jsxs as s}from"react/jsx-runtime";var u=`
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
`;function v(){return o("style",{children:u})}function p(i){let r=Array.isArray(i.items)?i.items:[{name:"Smoked Saffron Lamb Chops",category:"Hearth",price:"\u20B9780",description:"48-hour marinated lamb rack finished over glowing oak embers."},{name:"Charred Burrata Kulcha",category:"Breads",price:"\u20B9440",description:"Blistered sourdough flatbread topped with truffle oil and chili."},{name:"Ember-Roasted Cauliflower",category:"Plates",price:"\u20B9390",description:"Tahini saffron glaze, toasted pine nuts, and pomegranate."}],a=["All",...Array.from(new Set(r.map(t=>t.category).filter(Boolean)))],[e,n]=x("All"),d=e==="All"?r:r.filter(t=>t.category===e);return s("section",{className:"se-scope se-sec-alt",id:"menu",children:[o(v,{}),s("div",{className:"se-wrap",children:[s("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"16px",marginBottom:"40px"},children:[s("div",{children:[s("div",{className:"se-eyebrow",children:[o("span",{className:"se-dot"}),o("span",{children:i.label||"Tasting & Hearth Menu"})]}),o("h2",{className:"se-title",style:{marginBottom:0},children:i.title||"From the Live Hearth"})]}),a.length>1&&o("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:a.map(t=>o("button",{type:"button",onClick:()=>n(t),style:{padding:"7px 14px",borderRadius:"999px",fontSize:"12px",fontWeight:600,cursor:"pointer",border:"1px solid rgba(229, 169, 60, 0.35)",background:e===t?"#e5a93c":"transparent",color:e===t?"#14100b":"#f8f4ec"},children:t},t))})]}),o("div",{className:"se-grid-3",children:d.map((t,c)=>s("div",{className:"se-card",children:[t.image&&o("img",{src:t.image,alt:t.name,style:{width:"100%",aspectRatio:"4/3",objectFit:"cover",borderRadius:"12px",marginBottom:"14px"},loading:"lazy"}),s("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:"8px",marginBottom:"8px"},children:[o("h3",{className:"se-serif",style:{fontSize:"22px",fontWeight:600,margin:0,color:"var(--heading-color, #f8f4ec)"},children:t.name}),t.price&&o("span",{style:{color:"#e5a93c",fontWeight:700,fontSize:"14px"},children:t.price})]}),o("p",{style:{fontSize:"13.5px",lineHeight:1.6,margin:0,color:"var(--body-color, rgba(248,244,236,0.68))"},children:t.description})]},c))})]})]})}import{jsx as y}from"react/jsx-runtime";function l(i){return y(p,{...i})}import{jsx as m}from"react/jsx-runtime";function w(i,r,a){if(!i&&!r&&!a)return;let e={};if(i&&(i.bg&&(e["--brand-bg"]=i.bg),i.surface&&(e["--brand-surface"]=i.surface,e["--card-bg"]=i.surface),i.primary&&(e["--brand-primary"]=i.primary),i.accent&&(e["--brand-accent"]=i.accent),i.text&&(e["--brand-text"]=i.text,e["--section-text-color"]=i.text),i.muted&&(e["--brand-muted"]=i.muted,e["--section-muted-color"]=i.muted),i.fontHeading&&(e["--font-heading"]=i.fontHeading,e["--font-display"]=i.fontHeading),i.fontBody&&(e["--font-body"]=i.fontBody),i.radiusCard&&(e["--radius-card"]=i.radiusCard,e["--acet-radius"]=i.radiusCard),i.radiusButton&&(e["--radius-button"]=i.radiusButton),i.containerMaxWidth&&(e["--section-container-max-width"]=i.containerMaxWidth)),a){if(a.backgroundColor&&(e["--section-bg"]=a.backgroundColor,e["--acet-bg"]=a.backgroundColor),a.containerRadius&&(e["--section-radius"]=a.containerRadius,e.borderRadius=a.containerRadius),a.containerShadow&&(e["--section-shadow"]=a.containerShadow,e.boxShadow=a.containerShadow),a.headingColor&&(e["--section-heading-color"]=a.headingColor),a.headingSize&&(e["--section-heading-size"]=a.headingSize),a.bodyColor||a.textColor){let n=a.bodyColor||a.textColor;e["--brand-text"]=n,e["--brand-muted"]=n,e["--section-text-color"]=n,e["--section-muted-color"]=n,e["--acet-muted"]=n}if(a.bodySize&&(e["--section-body-size"]=a.bodySize),a.fontFamily&&(e["--section-font-family"]=a.fontFamily,e["--font-heading"]=a.fontFamily,e["--font-body"]=a.fontFamily),a.headingWeight&&(e["--section-heading-weight"]=a.headingWeight),a.lineHeight&&(e["--section-line-height"]=a.lineHeight),a.letterSpacing&&(e["--section-letter-spacing"]=a.letterSpacing),a.cardBg&&(e["--brand-surface"]=a.cardBg,e["--card-bg"]=a.cardBg,e["--acet-surface"]=a.cardBg),a.cardBorderColor&&(e["--card-border"]=a.cardBorderColor,e["--acet-border"]=a.cardBorderColor),a.cardRadius||a.borderRadius){let n=a.cardRadius||a.borderRadius;e["--radius-card"]=n,e["--acet-radius"]=n}a.cardPadding&&(e["--card-padding"]=a.cardPadding),(a.cardShadow||a.shadow)&&(e["--card-shadow"]=a.cardShadow||a.shadow),a.buttonBg&&(e["--brand-primary"]=a.buttonBg,e["--btn-bg"]=a.buttonBg,e["--acet-primary"]=a.buttonBg),a.buttonText&&(e["--btn-text"]=a.buttonText),a.buttonRadius&&(e["--radius-button"]=a.buttonRadius)}return r&&(r.bg&&(e["--brand-surface"]=r.bg,e["--card-bg"]=r.bg,e["--acet-surface"]=r.bg),r.borderColor&&(e["--card-border"]=r.borderColor,e["--acet-border"]=r.borderColor),r.radius&&(e["--radius-card"]=r.radius,e["--acet-radius"]=r.radius),r.padding&&(e["--card-padding"]=r.padding),r.shadow&&(e["--card-shadow"]=r.shadow)),e}function b(i,r){let a=({styles:e,style:n,className:d,rootStyles:t,cardStyles:c,styleOverrides:g,...f})=>{if(!!!(e||n||d||t||c||g))return m(i,{...f});let h={...w(t,c,g),...n,...e};return m("div",{className:d,style:h,children:m(i,{...f})})};return a.displayName=r||i.displayName||i.name||"StyledComponent",a}var A=b(l);export{A as default};
//# sourceMappingURL=index.js.map
