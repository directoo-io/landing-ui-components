import{jsx as e,jsxs as a}from"react/jsx-runtime";function s({items:r=["Open-Hearth Embers","Line-Caught Coastal Harvest","Single-Estate Saffron","Zero Commission Direct Dining","Sommelier Wine Pairings"]}){let t=[...r,...r];return a("div",{style:{overflow:"hidden",borderTop:"1px solid rgba(229, 169, 60, 0.2)",borderBottom:"1px solid rgba(229, 169, 60, 0.2)",background:"var(--section-bg, #12100e)",padding:"0.95rem 0"},children:[e("style",{children:`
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
      `}),e("div",{className:"kms-track",children:t.map((n,i)=>a("span",{style:{display:"inline-flex",alignItems:"center",gap:"2.25rem",fontSize:"0.78rem",fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"#faf6ee",whiteSpace:"nowrap"},children:[e("span",{children:n}),e("span",{style:{color:"var(--brand-primary, #e5a93c)"},children:"\u2726"})]},i))})]})}export{s as default};
//# sourceMappingURL=index.js.map
