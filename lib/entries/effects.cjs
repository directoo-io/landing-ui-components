var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/entries/effects.ts
var effects_exports = {};
__export(effects_exports, {
  ACETERNITY_CSS: () => ACETERNITY_CSS,
  Acet3dGallery: () => Acet3dGallery,
  AcetAuroraHero: () => AcetAuroraHero,
  AcetBentoGrid: () => AcetBentoGrid,
  AcetGlowCards: () => AcetGlowCards,
  AcetLampHero: () => AcetLampHero,
  AcetMovingCards: () => AcetMovingCards,
  AcetSpotlightHero: () => AcetSpotlightHero,
  AceternityStyleOnce: () => AceternityStyleOnce,
  MagicBorderBeam: () => MagicBorderBeam,
  MagicNumberTicker: () => MagicNumberTicker,
  MagicShimmerCta: () => MagicShimmerCta
});
module.exports = __toCommonJS(effects_exports);

// src/shared/withStyleProps.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function resolveStyleVars(rootStyles, cardStyles, styleOverrides) {
  if (!rootStyles && !cardStyles && !styleOverrides) return void 0;
  const vars = {};
  if (rootStyles) {
    if (rootStyles.bg) vars["--brand-bg"] = rootStyles.bg;
    if (rootStyles.surface) {
      vars["--brand-surface"] = rootStyles.surface;
      vars["--card-bg"] = rootStyles.surface;
    }
    if (rootStyles.primary) vars["--brand-primary"] = rootStyles.primary;
    if (rootStyles.accent) vars["--brand-accent"] = rootStyles.accent;
    if (rootStyles.text) {
      vars["--brand-text"] = rootStyles.text;
      vars["--section-text-color"] = rootStyles.text;
    }
    if (rootStyles.muted) {
      vars["--brand-muted"] = rootStyles.muted;
      vars["--section-muted-color"] = rootStyles.muted;
    }
    if (rootStyles.fontHeading) {
      vars["--font-heading"] = rootStyles.fontHeading;
      vars["--font-display"] = rootStyles.fontHeading;
    }
    if (rootStyles.fontBody) vars["--font-body"] = rootStyles.fontBody;
    if (rootStyles.radiusCard) {
      vars["--radius-card"] = rootStyles.radiusCard;
      vars["--acet-radius"] = rootStyles.radiusCard;
    }
    if (rootStyles.radiusButton) vars["--radius-button"] = rootStyles.radiusButton;
    if (rootStyles.containerMaxWidth) {
      vars["--section-container-max-width"] = rootStyles.containerMaxWidth;
    }
  }
  if (styleOverrides) {
    if (styleOverrides.backgroundColor) {
      vars["--section-bg"] = styleOverrides.backgroundColor;
      vars["--acet-bg"] = styleOverrides.backgroundColor;
    }
    if (styleOverrides.containerRadius) {
      vars["--section-radius"] = styleOverrides.containerRadius;
      vars.borderRadius = styleOverrides.containerRadius;
    }
    if (styleOverrides.containerShadow) {
      vars["--section-shadow"] = styleOverrides.containerShadow;
      vars.boxShadow = styleOverrides.containerShadow;
    }
    if (styleOverrides.headingColor) vars["--section-heading-color"] = styleOverrides.headingColor;
    if (styleOverrides.headingSize) vars["--section-heading-size"] = styleOverrides.headingSize;
    if (styleOverrides.bodyColor || styleOverrides.textColor) {
      const c = styleOverrides.bodyColor || styleOverrides.textColor;
      vars["--brand-text"] = c;
      vars["--brand-muted"] = c;
      vars["--section-text-color"] = c;
      vars["--section-muted-color"] = c;
      vars["--acet-muted"] = c;
    }
    if (styleOverrides.bodySize) vars["--section-body-size"] = styleOverrides.bodySize;
    if (styleOverrides.fontFamily) {
      vars["--section-font-family"] = styleOverrides.fontFamily;
      vars["--font-heading"] = styleOverrides.fontFamily;
      vars["--font-body"] = styleOverrides.fontFamily;
    }
    if (styleOverrides.headingWeight) vars["--section-heading-weight"] = styleOverrides.headingWeight;
    if (styleOverrides.lineHeight) vars["--section-line-height"] = styleOverrides.lineHeight;
    if (styleOverrides.letterSpacing) vars["--section-letter-spacing"] = styleOverrides.letterSpacing;
    if (styleOverrides.cardBg) {
      vars["--brand-surface"] = styleOverrides.cardBg;
      vars["--card-bg"] = styleOverrides.cardBg;
      vars["--acet-surface"] = styleOverrides.cardBg;
    }
    if (styleOverrides.cardBorderColor) {
      vars["--card-border"] = styleOverrides.cardBorderColor;
      vars["--acet-border"] = styleOverrides.cardBorderColor;
    }
    if (styleOverrides.cardRadius || styleOverrides.borderRadius) {
      const r = styleOverrides.cardRadius || styleOverrides.borderRadius;
      vars["--radius-card"] = r;
      vars["--acet-radius"] = r;
    }
    if (styleOverrides.cardPadding) vars["--card-padding"] = styleOverrides.cardPadding;
    if (styleOverrides.cardShadow || styleOverrides.shadow) {
      vars["--card-shadow"] = styleOverrides.cardShadow || styleOverrides.shadow;
    }
    if (styleOverrides.buttonBg) {
      vars["--brand-primary"] = styleOverrides.buttonBg;
      vars["--btn-bg"] = styleOverrides.buttonBg;
      vars["--acet-primary"] = styleOverrides.buttonBg;
    }
    if (styleOverrides.buttonText) vars["--btn-text"] = styleOverrides.buttonText;
    if (styleOverrides.buttonRadius) vars["--radius-button"] = styleOverrides.buttonRadius;
  }
  if (cardStyles) {
    if (cardStyles.bg) {
      vars["--brand-surface"] = cardStyles.bg;
      vars["--card-bg"] = cardStyles.bg;
      vars["--acet-surface"] = cardStyles.bg;
    }
    if (cardStyles.borderColor) {
      vars["--card-border"] = cardStyles.borderColor;
      vars["--acet-border"] = cardStyles.borderColor;
    }
    if (cardStyles.radius) {
      vars["--radius-card"] = cardStyles.radius;
      vars["--acet-radius"] = cardStyles.radius;
    }
    if (cardStyles.padding) vars["--card-padding"] = cardStyles.padding;
    if (cardStyles.shadow) vars["--card-shadow"] = cardStyles.shadow;
  }
  return vars;
}
function withStyleProps(Wrapped, displayName) {
  const StyledComponent = ({
    styles,
    style,
    className,
    rootStyles,
    cardStyles,
    styleOverrides,
    ...rest
  }) => {
    const hasWrapperProps = Boolean(
      styles || style || className || rootStyles || cardStyles || styleOverrides
    );
    if (!hasWrapperProps) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrapped, { ...rest });
    }
    const styleVars = resolveStyleVars(rootStyles, cardStyles, styleOverrides);
    const mergedStyle = {
      ...styleVars,
      ...style,
      ...styles
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className, style: mergedStyle, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrapped, { ...rest }) });
  };
  StyledComponent.displayName = displayName || Wrapped.displayName || Wrapped.name || "StyledComponent";
  return StyledComponent;
}

// src/shared/aceternityStyles.ts
var import_react = require("react");
var STYLE_ID = "landing-ui-aceternity-styles";
var ACETERNITY_CSS = `
.acet-wrap {
  --acet-bg: var(--section-bg, #09090b);
  --acet-surface: var(--card-bg, #18181b);
  --acet-border: var(--card-border, rgba(255, 255, 255, 0.12));
  --acet-primary: var(--brand-primary, #f59e0b);
  --acet-accent: var(--brand-accent, #8b5cf6);
  --acet-text: var(--section-text-color, #fafafa);
  --acet-muted: var(--section-muted-color, #a1a1aa);
  --acet-radius: var(--radius-card, 18px);
  background: var(--acet-bg);
  color: var(--acet-text);
  position: relative;
  overflow: hidden;
  font-family: var(--section-font-family, var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif));
}
.acet-container { max-width: 1180px; margin: 0 auto; padding: 76px 24px; position: relative; z-index: 2; }
.acet-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.05); color: var(--acet-primary); font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 16px; }
.acet-h1 { font-family: var(--font-heading, var(--font-display, Georgia, serif)); font-size: clamp(2.4rem, 5.2vw, 4.4rem); font-weight: 700; line-height: 1.06; margin: 0 0 18px; background: linear-gradient(180deg, #ffffff 0%, #a1a1aa 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.acet-h2 { font-family: var(--section-font-family, var(--font-heading, var(--font-display, Georgia, serif))); font-size: var(--section-heading-size, clamp(1.9rem, 3.6vw, 3rem)); font-weight: var(--section-heading-weight, 700); line-height: 1.12; margin: 0 0 12px; color: var(--section-heading-color, var(--acet-text)); }
.acet-sub { font-size: var(--section-body-size, 1rem); line-height: var(--section-line-height, 1.7); color: var(--acet-muted); max-width: 600px; margin: 0; }
.acet-grid-bg { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px); background-size: 42px 42px; mask-image: radial-gradient(ellipse at center, black 35%, transparent 80%); pointer-events: none; }
.acet-spotlight { position: absolute; top: -120px; left: 50%; transform: translateX(-50%); width: 680px; height: 420px; border-radius: 50%; background: radial-gradient(circle, rgba(245,158,11,0.22), rgba(139,92,246,0.12), transparent 70%); filter: blur(42px); pointer-events: none; }
.acet-shimmer-btn { display: inline-flex; align-items: center; gap: 8px; padding: 12px 26px; border-radius: var(--radius-button, 9999px); font-size: 14px; font-weight: 600; color: var(--btn-text, #09090b); background: linear-gradient(110deg, var(--acet-primary) 0%, #fde68a 45%, var(--acet-primary) 100%); background-size: 200% 100%; animation: acet-shimmer 3s linear infinite; text-decoration: none; border: none; cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease; }
.acet-shimmer-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(245,158,11,0.3); }
@keyframes acet-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
.acet-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 32px; }
@media (max-width: 860px) { .acet-bento { grid-template-columns: 1fr; } }
.acet-card { background: var(--acet-surface); border: 1px solid var(--acet-border); border-radius: var(--acet-radius); padding: var(--card-padding, 0); box-shadow: var(--card-shadow, none); overflow: hidden; transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease; position: relative; }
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
`;
function AceternityStyleOnce() {
  (0, import_react.useEffect)(() => {
    if (typeof document === "undefined") return;
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = ACETERNITY_CSS;
      document.head.appendChild(style);
    }
  }, []);
  return null;
}

// src/components/acet-3d-gallery/index.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function ParallaxGallerySection({
  label = "Our Space",
  title = "3D Perspective Gallery",
  items = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "acet-3d-grid", children: items.slice(0, 8).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "acet-3d-card", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "acet-card acet-3d-inner", children: [
        (item.image || item.src) && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { aspectRatio: "4 / 3", overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: item.image || item.src, alt: item.label || item.title || "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { padding: 14, fontSize: 13, fontWeight: 700, color: "var(--acet-text)" }, children: item.label || item.title })
      ] }) }, idx)) })
    ] })
  ] });
}

// src/components/acet-aurora-hero/index.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function AuroraHero({
  eyebrow = "Rooftop & Kitchen",
  headline = "Evenings lit by aurora & flavour.",
  subline = "From wood-fired pizzas and Asian wok classics to freshly brewed coffee under the stars.",
  ctaText = "Explore Menu",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "acet-aurora-layer", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "acet-container", style: { textAlign: "center", paddingTop: 64, paddingBottom: 64 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "acet-eyebrow", children: [
        "\u2726 ",
        eyebrow
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h1", { className: "acet-h1", style: { maxWidth: 820, marginInline: "auto" }, children: headline }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "acet-sub", style: { marginInline: "auto", marginBottom: 30 }, children: subline }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/components/acet-bento-grid/index.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function BentoGridSection({
  label = "Featured Collection",
  title = "Explore our signature highlights",
  subtitle = "Asymmetric Bento Grid built for dishes, spaces, or features.",
  items = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "acet-h2", children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "acet-sub", children: subtitle }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "acet-bento", children: items.slice(0, 6).map((item, idx) => {
        const isWide = idx === 0 || idx === 3;
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: `acet-card ${isWide ? "acet-bento-wide" : ""}`, style: { display: "flex", flexDirection: "column" }, children: [
          item.image && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { height: isWide ? 240 : 190, overflow: "hidden", position: "relative" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: item.image, alt: item.name || item.title || "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }),
            item.badge && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { position: "absolute", top: 12, left: 12, padding: "4px 10px", borderRadius: 999, background: "rgba(9,9,11,0.82)", color: "var(--acet-primary)", fontSize: 11, fontWeight: 700 }, children: item.badge })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { padding: 20 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { style: { margin: "0 0 6px", fontSize: "1.15rem", fontWeight: 700, color: "var(--acet-text)" }, children: item.name || item.title }),
            (item.desc || item.description) && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--acet-muted)" }, children: item.desc || item.description })
          ] })
        ] }, idx);
      }) })
    ] })
  ] });
}

// src/components/acet-glow-cards/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function GlowingCardsSection({
  label = "Why Choose Us",
  title = "Built with precision & care",
  cards = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "acet-glow-grid", children: cards.map((card, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "acet-card", style: { padding: 24 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: 24, marginBottom: 12 }, children: card.icon || "\u2726" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { style: { margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 700, color: "var(--acet-text)" }, children: card.title }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--acet-muted)" }, children: card.desc || card.description })
      ] }, i)) })
    ] })
  ] });
}

// src/components/acet-lamp-hero/index.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function LampEffectHero({
  eyebrow = "Signature Experience",
  headline = "Dining under a warm spotlight.",
  subline = "Bold flavours, open-air rooftop seating, and handcrafted plates made fresh to order.",
  ctaText = "Order Now",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "acet-lamp-beam", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "acet-container acet-lamp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "acet-lamp-bar", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "acet-eyebrow", children: [
        "\u2726 ",
        eyebrow
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h1", { className: "acet-h1", style: { maxWidth: 760 }, children: headline }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "acet-sub", style: { marginBottom: 28 }, children: subline }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/components/acet-moving-cards/index.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function InfiniteMovingCardsSection({
  label = "Guest Voices",
  title = "Loved by our community",
  items = []
}) {
  const list = items.length > 0 ? items : [
    { text: "Incredible ambience and unforgettable flavours.", author: "Aarav K.", role: "Regular Guest" },
    { text: "Fast direct ordering and warm hospitality every time.", author: "Meera S.", role: "Google Reviewer" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "acet-marquee", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "acet-marquee-track", children: [...list, ...list].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "acet-card acet-moving-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { color: "var(--acet-primary)", marginBottom: 10, fontSize: 13 }, children: "\u2605\u2605\u2605\u2605\u2605" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { style: { margin: "0 0 14px", fontSize: 14, lineHeight: 1.6, color: "var(--acet-text)" }, children: [
          "\u201C",
          item.text || item.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--acet-primary)" }, children: item.author || "Guest" }),
        item.role && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { fontSize: 11, color: "var(--acet-muted)" }, children: item.role })
      ] }, idx)) }) })
    ] })
  ] });
}

// src/components/acet-spotlight-hero/index.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function SpotlightHero({
  eyebrow = "Spotlight Hero",
  headline = "Crafted for memorable dining moments.",
  subline = "Experience chef-curated flavours, warm hospitality, and effortless direct ordering.",
  ctaText = "Order Now",
  ctaUrl = "#menu",
  heroImage = ""
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "acet-grid-bg", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "acet-spotlight", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
      "div",
      {
        className: "acet-container",
        style: { display: "grid", gridTemplateColumns: heroImage ? "1.1fr 0.9fr" : "1fr", gap: 40, alignItems: "center" },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "acet-eyebrow", children: [
              "\u2726 ",
              eyebrow
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { className: "acet-h1", children: headline }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "acet-sub", style: { marginBottom: 28 }, children: subline }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
              ctaText,
              " \u2192"
            ] })
          ] }),
          heroImage && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "acet-card", style: { aspectRatio: "4 / 3" }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: heroImage, alt: headline, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) })
        ]
      }
    )
  ] });
}

// src/components/magic-border-beam/index.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function BorderBeamSection({
  label = "Chef Showcase",
  title = "Crafted with zero shortcuts",
  subtitle = "Animated gradient border beam spotlighting your signature offer, chef promise, or flagship dish.",
  ctaText = "Order Direct",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "acet-container", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "acet-beam-box", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "acet-beam-inner", style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: { maxWidth: 640 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "acet-eyebrow", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { className: "acet-h2", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "acet-sub", children: subtitle })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] }) }) })
  ] });
}

// src/components/magic-number-ticker/index.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
function NumberTickerSection({
  stats = [
    { value: "4.8\u2605", label: "Google Rating" },
    { value: "1,200+", label: "Happy Guests" },
    { value: "45+", label: "Signature Dishes" },
    { value: "30 Min", label: "Direct Delivery" }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "acet-container", style: { paddingTop: 48, paddingBottom: 48 }, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "acet-ticker-grid", children: stats.map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "acet-card", style: { padding: 24, textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "acet-ticker-val", children: st.value }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { style: { marginTop: 8, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--acet-muted)" }, children: st.label })
    ] }, idx)) }) })
  ] });
}

// src/components/magic-shimmer-cta/index.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function ShimmerCtaSection({
  eyebrow = "Direct Ordering",
  title = "Ready for your next table?",
  subtitle = "Reserve a table or order directly from our kitchen with zero middleman markup.",
  ctaText = "Order Now",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "acet-spotlight", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "acet-container", style: { textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "acet-eyebrow", children: eyebrow }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "acet-h2", style: { marginInline: "auto", maxWidth: 680 }, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "acet-sub", style: { marginInline: "auto", marginBottom: 26 }, children: subtitle }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/entries/effects.ts
var Acet3dGallery = withStyleProps(ParallaxGallerySection, "Acet3dGallery");
var AcetAuroraHero = withStyleProps(AuroraHero, "AcetAuroraHero");
var AcetBentoGrid = withStyleProps(BentoGridSection, "AcetBentoGrid");
var AcetGlowCards = withStyleProps(GlowingCardsSection, "AcetGlowCards");
var AcetLampHero = withStyleProps(LampEffectHero, "AcetLampHero");
var AcetMovingCards = withStyleProps(InfiniteMovingCardsSection, "AcetMovingCards");
var AcetSpotlightHero = withStyleProps(SpotlightHero, "AcetSpotlightHero");
var MagicBorderBeam = withStyleProps(BorderBeamSection, "MagicBorderBeam");
var MagicNumberTicker = withStyleProps(NumberTickerSection, "MagicNumberTicker");
var MagicShimmerCta = withStyleProps(ShimmerCtaSection, "MagicShimmerCta");
//# sourceMappingURL=effects.cjs.map
