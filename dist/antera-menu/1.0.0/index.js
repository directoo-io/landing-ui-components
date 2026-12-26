import R,{useState as u}from"react";import{jsx as o,jsxs as d}from"react/jsx-runtime";var x=`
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
`;function k(){return o("style",{children:x})}function f(i){let r=Array.isArray(i.items)?i.items:[{name:"Raju Gari Kodi Pulao",price:"\u20B9395",category:"Pulao",veg:!1,description:"Fragrant seeraga samba rice cooked with spiced country chicken."},{name:"Avakaya Paneer Tikka",price:"\u20B9325",category:"Starters",veg:!0,description:"Char-grilled cottage cheese glazed with house mango pickle spice."},{name:"Natu Kodi Fry",price:"\u20B9410",category:"Starters",veg:!1,description:"Slow-roasted country chicken with curry leaves and cracked pepper."}],e=["All",...Array.from(new Set(r.map(n=>n.category).filter(Boolean)))],[a,t]=u("All"),c=a==="All"?r:r.filter(n=>n.category===a);return d("section",{className:"ak-scope ak-sec",id:"menu",children:[o(k,{}),d("div",{className:"ak-wrap",children:[d("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"16px",marginBottom:"36px"},children:[d("div",{children:[o("div",{className:"ak-label",children:i.label||"Signature Menu"}),o("h2",{className:"ak-title",style:{marginBottom:0},children:i.title||"Kitchen Favorites"})]}),e.length>1&&o("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:e.map(n=>o("button",{type:"button",onClick:()=>t(n),style:{padding:"7px 14px",borderRadius:"999px",fontSize:"12.5px",fontWeight:600,cursor:"pointer",border:"1px solid rgba(180, 123, 43, 0.35)",background:a===n?"#1c1208":"transparent",color:a===n?"#fdfaf3":"#1c1208"},children:n},n))})]}),o("div",{className:"ak-grid-3",children:c.map((n,s)=>d("div",{className:"ak-card",children:[n.image&&o("img",{src:n.image,alt:n.name,style:{width:"100%",aspectRatio:"4/3",objectFit:"cover",borderRadius:"10px",marginBottom:"14px"},loading:"lazy"}),d("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:"8px",marginBottom:"6px"},children:[o("h3",{className:"ak-serif",style:{fontSize:"21px",fontWeight:600,margin:0,color:"var(--heading-color, #1c1208)"},children:n.name}),n.price&&o("span",{style:{fontWeight:700,fontSize:"14px",color:"#b47b2b"},children:n.price})]}),o("p",{style:{fontSize:"13.5px",lineHeight:1.55,color:"var(--body-color, #6c5b49)",margin:0},children:n.description})]},s))})]})]})}import{jsx as v}from"react/jsx-runtime";function g(i){return v(f,{...i})}import{jsx as l}from"react/jsx-runtime";function y(i,r,e){if(!i&&!r&&!e)return;let a={};if(i&&(i.bg&&(a["--brand-bg"]=i.bg),i.surface&&(a["--brand-surface"]=i.surface,a["--card-bg"]=i.surface),i.primary&&(a["--brand-primary"]=i.primary),i.accent&&(a["--brand-accent"]=i.accent),i.text&&(a["--brand-text"]=i.text,a["--section-text-color"]=i.text),i.muted&&(a["--brand-muted"]=i.muted,a["--section-muted-color"]=i.muted),i.fontHeading&&(a["--font-heading"]=i.fontHeading,a["--font-display"]=i.fontHeading),i.fontBody&&(a["--font-body"]=i.fontBody),i.radiusCard&&(a["--radius-card"]=i.radiusCard,a["--acet-radius"]=i.radiusCard),i.radiusButton&&(a["--radius-button"]=i.radiusButton),i.containerMaxWidth&&(a["--section-container-max-width"]=i.containerMaxWidth)),e){if(e.backgroundColor&&(a["--section-bg"]=e.backgroundColor,a["--acet-bg"]=e.backgroundColor),e.containerRadius&&(a["--section-radius"]=e.containerRadius,a.borderRadius=e.containerRadius),e.containerShadow&&(a["--section-shadow"]=e.containerShadow,a.boxShadow=e.containerShadow),e.headingColor&&(a["--section-heading-color"]=e.headingColor),e.headingSize&&(a["--section-heading-size"]=e.headingSize),e.bodyColor||e.textColor){let t=e.bodyColor||e.textColor;a["--brand-text"]=t,a["--brand-muted"]=t,a["--section-text-color"]=t,a["--section-muted-color"]=t,a["--acet-muted"]=t}if(e.bodySize&&(a["--section-body-size"]=e.bodySize),e.fontFamily&&(a["--section-font-family"]=e.fontFamily,a["--font-heading"]=e.fontFamily,a["--font-body"]=e.fontFamily),e.headingWeight&&(a["--section-heading-weight"]=e.headingWeight),e.lineHeight&&(a["--section-line-height"]=e.lineHeight),e.letterSpacing&&(a["--section-letter-spacing"]=e.letterSpacing),e.cardBg&&(a["--brand-surface"]=e.cardBg,a["--card-bg"]=e.cardBg,a["--acet-surface"]=e.cardBg),e.cardBorderColor&&(a["--card-border"]=e.cardBorderColor,a["--acet-border"]=e.cardBorderColor),e.cardRadius||e.borderRadius){let t=e.cardRadius||e.borderRadius;a["--radius-card"]=t,a["--acet-radius"]=t}e.cardPadding&&(a["--card-padding"]=e.cardPadding),(e.cardShadow||e.shadow)&&(a["--card-shadow"]=e.cardShadow||e.shadow),e.buttonBg&&(a["--brand-primary"]=e.buttonBg,a["--btn-bg"]=e.buttonBg,a["--acet-primary"]=e.buttonBg),e.buttonText&&(a["--btn-text"]=e.buttonText),e.buttonRadius&&(a["--radius-button"]=e.buttonRadius)}return r&&(r.bg&&(a["--brand-surface"]=r.bg,a["--card-bg"]=r.bg,a["--acet-surface"]=r.bg),r.borderColor&&(a["--card-border"]=r.borderColor,a["--acet-border"]=r.borderColor),r.radius&&(a["--radius-card"]=r.radius,a["--acet-radius"]=r.radius),r.padding&&(a["--card-padding"]=r.padding),r.shadow&&(a["--card-shadow"]=r.shadow)),a}function h(i,r){let e=({styles:a,style:t,className:c,rootStyles:n,cardStyles:s,styleOverrides:m,...p})=>{if(!!!(a||t||c||n||s||m))return l(i,{...p});let b={...y(n,s,m),...t,...a};return l("div",{className:c,style:b,children:l(i,{...p})})};return e.displayName=r||i.displayName||i.name||"StyledComponent",e}var D=h(g);export{D as default};
//# sourceMappingURL=index.js.map
