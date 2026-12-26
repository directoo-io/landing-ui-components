import{jsx as t,jsxs as c}from"react/jsx-runtime";function i({items:e=["Open-Hearth Embers","Line-Caught Coastal Harvest","Single-Estate Saffron","Zero Commission Direct Dining","Sommelier Wine Pairings"]}){let a=[...e,...e];return c("div",{style:{overflow:"hidden",borderTop:"1px solid rgba(229, 169, 60, 0.2)",borderBottom:"1px solid rgba(229, 169, 60, 0.2)",background:"var(--section-bg, #12100e)",padding:"0.95rem 0"},children:[t("style",{children:`
        @keyframes kms-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .kms-track {
          display: flex;
          width: max-content;
          gap: 2.25rem;
          animation: kms-scroll 28s linear infinite;
        }
        .kms-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .kms-track { animation: none; }
        }
      `}),t("div",{className:"kms-track",children:a.map((n,r)=>c("span",{style:{display:"inline-flex",alignItems:"center",gap:"2.25rem",fontSize:"0.78rem",fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"#faf6ee",whiteSpace:"nowrap"},children:[t("span",{children:n}),t("span",{style:{color:"var(--brand-primary, #e5a93c)"},children:"\u2726"})]},r))})]})}import{jsx as o}from"react/jsx-runtime";function g(e){if(!e)return;let a={};return e.bg&&(a["--brand-bg"]=e.bg),e.surface&&(a["--brand-surface"]=e.surface),e.primary&&(a["--brand-primary"]=e.primary),e.accent&&(a["--brand-accent"]=e.accent),e.text&&(a["--brand-text"]=e.text),e.muted&&(a["--brand-muted"]=e.muted),e.fontHeading&&(a["--font-heading"]=e.fontHeading,a["--font-display"]=e.fontHeading),e.fontBody&&(a["--font-body"]=e.fontBody),e.radiusCard&&(a["--radius-card"]=e.radiusCard),e.radiusButton&&(a["--radius-button"]=e.radiusButton),e.containerMaxWidth&&(a["--section-container-max-width"]=e.containerMaxWidth),a}function f(e,a){let n=({styles:r,style:s,className:p,rootStyles:d,...m})=>{if(!!!(r||s||p||d))return o(e,{...m});let u={...g(d),...s,...r};return o("div",{className:p,style:u,children:o(e,{...m})})};return n.displayName=a||e.displayName||e.name||"StyledComponent",n}var k=f(i);export{k as default};
//# sourceMappingURL=index.js.map
