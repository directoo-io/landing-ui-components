import{useEffect as b}from"react";var l="landing-ui-aceternity-styles",x=`
.acet-wrap {
  --acet-bg: #09090b;
  --acet-surface: #18181b;
  --acet-border: rgba(255, 255, 255, 0.12);
  --acet-primary: var(--brand-primary, #f59e0b);
  --acet-accent: var(--brand-accent, #8b5cf6);
  --acet-text: #fafafa;
  --acet-muted: #a1a1aa;
  --acet-radius: var(--radius-card, 18px);
  background: var(--acet-bg);
  color: var(--acet-text);
  position: relative;
  overflow: hidden;
  font-family: var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif);
}
.acet-container { max-width: 1180px; margin: 0 auto; padding: 76px 24px; position: relative; z-index: 2; }
.acet-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.05); color: var(--acet-primary); font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 16px; }
.acet-h1 { font-family: var(--font-heading, var(--font-display, Georgia, serif)); font-size: clamp(2.4rem, 5.2vw, 4.4rem); font-weight: 700; line-height: 1.06; margin: 0 0 18px; background: linear-gradient(180deg, #ffffff 0%, #a1a1aa 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.acet-h2 { font-family: var(--font-heading, var(--font-display, Georgia, serif)); font-size: clamp(1.9rem, 3.6vw, 3rem); font-weight: 700; line-height: 1.12; margin: 0 0 12px; color: var(--acet-text); }
.acet-sub { font-size: 1rem; line-height: 1.7; color: var(--acet-muted); max-width: 600px; margin: 0; }
.acet-grid-bg { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px); background-size: 42px 42px; mask-image: radial-gradient(ellipse at center, black 35%, transparent 80%); pointer-events: none; }
.acet-spotlight { position: absolute; top: -120px; left: 50%; transform: translateX(-50%); width: 680px; height: 420px; border-radius: 50%; background: radial-gradient(circle, rgba(245,158,11,0.22), rgba(139,92,246,0.12), transparent 70%); filter: blur(42px); pointer-events: none; }
.acet-shimmer-btn { display: inline-flex; align-items: center; gap: 8px; padding: 12px 26px; border-radius: 9999px; font-size: 14px; font-weight: 600; color: #09090b; background: linear-gradient(110deg, var(--acet-primary) 0%, #fde68a 45%, var(--acet-primary) 100%); background-size: 200% 100%; animation: acet-shimmer 3s linear infinite; text-decoration: none; border: none; cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease; }
.acet-shimmer-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(245,158,11,0.3); }
@keyframes acet-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
.acet-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 32px; }
@media (max-width: 860px) { .acet-bento { grid-template-columns: 1fr; } }
.acet-card { background: var(--acet-surface); border: 1px solid var(--acet-border); border-radius: var(--acet-radius); overflow: hidden; transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease; position: relative; }
.acet-card:hover { transform: translateY(-4px); border-color: var(--acet-primary); box-shadow: 0 18px 40px rgba(0,0,0,0.4); }
.acet-bento-wide { grid-column: span 2; }
@media (max-width: 860px) { .acet-bento-wide { grid-column: span 1; } }
.acet-glow-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 32px; }
.acet-marquee { overflow: hidden; margin-top: 32px; mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent); }
.acet-marquee-track { display: flex; gap: 20px; width: max-content; animation: acet-scroll 32s linear infinite; }
.acet-marquee:hover .acet-marquee-track { animation-play-state: paused; }
@keyframes acet-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.acet-moving-card { width: 340px; flex-shrink: 0; padding: 22px; }
.acet-lamp-wrap { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; padding-top: 96px; }
.acet-lamp-beam { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: min(640px, 90vw); height: 220px; background: conic-gradient(from 90deg at 50% 0%, transparent 0deg, rgba(245,158,11,0.35) 140deg, rgba(245,158,11,0.65) 180deg, rgba(245,158,11,0.35) 220deg, transparent 360deg); filter: blur(28px); pointer-events: none; animation: acet-lamp-pulse 5s ease-in-out infinite alternate; }
.acet-lamp-bar { width: min(420px, 78vw); height: 2px; background: linear-gradient(90deg, transparent, var(--acet-primary), transparent); box-shadow: 0 0 24px 3px var(--acet-primary); margin-bottom: 32px; }
@keyframes acet-lamp-pulse { from { opacity: 0.72; transform: translateX(-50%) scaleX(0.95); } to { opacity: 1; transform: translateX(-50%) scaleX(1.06); } }
.acet-aurora-layer { position: absolute; inset: -40%; background: radial-gradient(circle at 20% 30%, rgba(139,92,246,0.28), transparent 45%), radial-gradient(circle at 80% 25%, rgba(245,158,11,0.24), transparent 45%), radial-gradient(circle at 50% 80%, rgba(16,185,129,0.2), transparent 50%); filter: blur(48px); animation: acet-aurora-drift 14s ease-in-out infinite alternate; pointer-events: none; }
@keyframes acet-aurora-drift { from { transform: translate(-4%, -3%) rotate(0deg); } to { transform: translate(4%, 3%) rotate(6deg); } }
.acet-beam-box { position: relative; border-radius: var(--acet-radius); padding: 2px; background: linear-gradient(120deg, rgba(255,255,255,0.08), var(--acet-primary), var(--acet-accent), rgba(255,255,255,0.08)); background-size: 260% 260%; animation: acet-beam-flow 5s linear infinite; }
.acet-beam-inner { background: var(--acet-surface); border-radius: calc(var(--acet-radius) - 2px); padding: 36px 28px; }
@keyframes acet-beam-flow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
.acet-ticker-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 20px; }
.acet-ticker-val { font-family: var(--font-heading, var(--font-display, Georgia, serif)); font-size: clamp(2.1rem, 4vw, 3.2rem); font-weight: 700; color: var(--acet-primary); line-height: 1; }
.acet-3d-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin-top: 32px; }
.acet-3d-card { perspective: 900px; }
.acet-3d-inner { transition: transform 0.35s ease, box-shadow 0.35s ease; transform-style: preserve-3d; }
.acet-3d-card:hover .acet-3d-inner { transform: rotateX(4deg) rotateY(-4deg) translateY(-6px); }
`;function g(){return b(()=>{if(!(typeof document>"u")&&!document.getElementById(l)){let a=document.createElement("style");a.id=l,a.textContent=x,document.head.appendChild(a)}},[]),null}import{jsx as t,jsxs as n}from"react/jsx-runtime";function c({eyebrow:a="Spotlight Hero",headline:e="Crafted for memorable dining moments.",subline:i="Experience chef-curated flavours, warm hospitality, and effortless direct ordering.",ctaText:o="Order Now",ctaUrl:s="#menu",heroImage:r=""}){return n("section",{className:"acet-wrap",children:[t(g,{}),t("div",{className:"acet-grid-bg","aria-hidden":"true"}),t("div",{className:"acet-spotlight","aria-hidden":"true"}),n("div",{className:"acet-container",style:{display:"grid",gridTemplateColumns:r?"1.1fr 0.9fr":"1fr",gap:40,alignItems:"center"},children:[n("div",{children:[n("span",{className:"acet-eyebrow",children:["\u2726 ",a]}),t("h1",{className:"acet-h1",children:e}),t("p",{className:"acet-sub",style:{marginBottom:28},children:i}),n("a",{href:s,className:"acet-shimmer-btn",children:[o," \u2192"]})]}),r&&t("div",{className:"acet-card",style:{aspectRatio:"4 / 3"},children:t("img",{src:r,alt:e,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})})]})]})}import{jsx as d}from"react/jsx-runtime";function h(a){if(!a)return;let e={};return a.bg&&(e["--brand-bg"]=a.bg),a.surface&&(e["--brand-surface"]=a.surface),a.primary&&(e["--brand-primary"]=a.primary),a.accent&&(e["--brand-accent"]=a.accent),a.text&&(e["--brand-text"]=a.text),a.muted&&(e["--brand-muted"]=a.muted),a.fontHeading&&(e["--font-heading"]=a.fontHeading,e["--font-display"]=a.fontHeading),a.fontBody&&(e["--font-body"]=a.fontBody),a.radiusCard&&(e["--radius-card"]=a.radiusCard),a.radiusButton&&(e["--radius-button"]=a.radiusButton),a.containerMaxWidth&&(e["--section-container-max-width"]=a.containerMaxWidth),e}function f(a,e){let i=({styles:o,style:s,className:r,rootStyles:p,...m})=>{if(!!!(o||s||r||p))return d(a,{...m});let u={...h(p),...s,...o};return d("div",{className:r,style:u,children:d(a,{...m})})};return i.displayName=e||a.displayName||a.name||"StyledComponent",i}var S=f(c);export{S as default};
//# sourceMappingURL=index.js.map
