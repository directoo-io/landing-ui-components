import{useEffect as m,useRef as p,useState as f}from"react";import{jsx as r,jsxs as n}from"react/jsx-runtime";function g({obj:e,index:s}){let t=p(null),[a,o]=f(!1);return m(()=>{let i=t.current;if(!i||typeof IntersectionObserver>"u"){o(!0);return}let l=new IntersectionObserver(c=>{for(let d of c)d.isIntersecting&&o(!0)},{threshold:.2});return l.observe(i),()=>l.disconnect()},[]),n("div",{ref:t,style:{display:"grid",gridTemplateColumns:e.image?"110px 1fr":"1fr",gap:"1.25rem",alignItems:"center",backgroundColor:"var(--brand-surface, #141210)",border:"1px solid var(--card-border, rgba(229, 169, 60, 0.22))",borderRadius:"var(--radius-card, 16px)",padding:"1.25rem",opacity:a?1:.2,transform:a?"translate3d(0, 0, 0) scale(1)":`translate3d(${s%2===0?"24px":"-24px"}, 28px, 0) scale(0.95)`,transition:"opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)"},children:[e.image&&r("img",{src:e.image,alt:e.title,loading:"lazy",style:{width:"110px",height:"110px",objectFit:"cover",borderRadius:"12px",display:"block"}}),n("div",{children:[r("div",{style:{fontSize:"0.7rem",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--brand-primary, #e5a93c)",marginBottom:"0.35rem"},children:e.step}),r("h3",{style:{fontFamily:"var(--section-font-family, var(--font-heading, Georgia, serif))",fontSize:"1.3rem",margin:"0 0 0.35rem 0",color:"var(--section-heading-color, var(--brand-text, #faf6ee))"},children:e.title}),r("p",{style:{margin:0,fontSize:"0.92rem",lineHeight:1.55,color:"var(--brand-muted, #b8afa3)"},children:e.description})]})]})}function v({eyebrow:e="Scroll-Driven Craft",heading:s="From Ember to Table",intro:t="Each element arrives in sequence \u2014 live-fire preparation, single-origin spice tempering, and coastal plating.",objects:a=[]}){return n("div",{id:"scroll-story",className:"sos-grid",children:[r("style",{children:`
        .sos-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 2.5rem;
          align-items: start;
        }
        .sos-sticky {
          position: sticky;
          top: 100px;
        }
        @media (max-width: 820px) {
          .sos-grid { grid-template-columns: 1fr; }
          .sos-sticky { position: static; }
        }
      `}),n("div",{className:"sos-sticky",children:[e&&r("div",{style:{fontSize:"0.72rem",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--brand-primary, #e5a93c)",marginBottom:"0.6rem"},children:e}),r("h2",{style:{fontFamily:"var(--section-font-family, var(--font-heading, Georgia, serif))",fontSize:"clamp(2rem, 3.8vw, 2.9rem)",lineHeight:1.1,margin:"0 0 1rem 0",color:"var(--section-heading-color, var(--brand-text, #faf6ee))"},children:s}),t&&r("p",{style:{margin:0,fontSize:"1rem",lineHeight:1.65,color:"var(--brand-muted, #b8afa3)"},children:t})]}),r("div",{style:{display:"flex",flexDirection:"column",gap:"1.25rem"},children:a.map((o,i)=>r(g,{obj:o,index:i},i))})]})}export{v as default};
//# sourceMappingURL=index.js.map
