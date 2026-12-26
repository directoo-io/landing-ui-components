import N,{useState as h}from"react";import{jsx as i,jsxs as n}from"react/jsx-runtime";var v=`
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
`;function x(){return i("style",{children:v})}function p(a){let r=Array.isArray(a.items)?a.items:[{name:"Raju Gari Kodi Pulao",price:"\u20B9395",category:"Pulao",veg:!1,description:"Fragrant seeraga samba rice cooked with spiced country chicken."},{name:"Avakaya Paneer Tikka",price:"\u20B9325",category:"Starters",veg:!0,description:"Char-grilled cottage cheese glazed with house mango pickle spice."},{name:"Natu Kodi Fry",price:"\u20B9410",category:"Starters",veg:!1,description:"Slow-roasted country chicken with curry leaves and cracked pepper."}],o=["All",...Array.from(new Set(r.map(e=>e.category).filter(Boolean)))],[t,s]=h("All"),d=t==="All"?r:r.filter(e=>e.category===t);return n("section",{className:"ak-scope ak-sec",id:"menu",children:[i(x,{}),n("div",{className:"ak-wrap",children:[n("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"16px",marginBottom:"36px"},children:[n("div",{children:[i("div",{className:"ak-label",children:a.label||"Signature Menu"}),i("h2",{className:"ak-title",style:{marginBottom:0},children:a.title||"Kitchen Favorites"})]}),o.length>1&&i("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:o.map(e=>i("button",{type:"button",onClick:()=>s(e),style:{padding:"7px 14px",borderRadius:"999px",fontSize:"12.5px",fontWeight:600,cursor:"pointer",border:"1px solid rgba(180, 123, 43, 0.35)",background:t===e?"#1c1208":"transparent",color:t===e?"#fdfaf3":"#1c1208"},children:e},e))})]}),i("div",{className:"ak-grid-3",children:d.map((e,l)=>n("div",{className:"ak-card",children:[e.image&&i("img",{src:e.image,alt:e.name,style:{width:"100%",aspectRatio:"4/3",objectFit:"cover",borderRadius:"10px",marginBottom:"14px"},loading:"lazy"}),n("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:"8px",marginBottom:"6px"},children:[i("h3",{className:"ak-serif",style:{fontSize:"21px",fontWeight:600,margin:0,color:"var(--heading-color, #1c1208)"},children:e.name}),e.price&&i("span",{style:{fontWeight:700,fontSize:"14px",color:"#b47b2b"},children:e.price})]}),i("p",{style:{fontSize:"13.5px",lineHeight:1.55,color:"var(--body-color, #6c5b49)",margin:0},children:e.description})]},l))})]})]})}import{jsx as b}from"react/jsx-runtime";function c(a){return b(p,{...a})}import{jsx as m}from"react/jsx-runtime";function k(a){if(!a)return;let r={};return a.bg&&(r["--brand-bg"]=a.bg),a.surface&&(r["--brand-surface"]=a.surface),a.primary&&(r["--brand-primary"]=a.primary),a.accent&&(r["--brand-accent"]=a.accent),a.text&&(r["--brand-text"]=a.text),a.muted&&(r["--brand-muted"]=a.muted),a.fontHeading&&(r["--font-heading"]=a.fontHeading,r["--font-display"]=a.fontHeading),a.fontBody&&(r["--font-body"]=a.fontBody),a.radiusCard&&(r["--radius-card"]=a.radiusCard),a.radiusButton&&(r["--radius-button"]=a.radiusButton),a.containerMaxWidth&&(r["--section-container-max-width"]=a.containerMaxWidth),r}function g(a,r){let o=({styles:t,style:s,className:d,rootStyles:e,...l})=>{if(!!!(t||s||d||e))return m(a,{...l});let f={...k(e),...s,...t};return m("div",{className:d,style:f,children:m(a,{...l})})};return o.displayName=r||a.displayName||a.name||"StyledComponent",o}var D=g(c);export{D as default};
//# sourceMappingURL=index.js.map
