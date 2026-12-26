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

// src/entries/themes/kalingapatnam.ts
var kalingapatnam_exports = {};
__export(kalingapatnam_exports, {
  KalingapatnamFooter: () => KalingapatnamFooter2,
  KalingapatnamHeader: () => KalingapatnamHeader2,
  KalingapatnamHero: () => KalingapatnamHero2,
  KalingapatnamMenu: () => KalingapatnamMenu2,
  KalingapatnamTestimonials: () => KalingapatnamTestimonials2,
  KalingapatnamWhy: () => KalingapatnamWhy2
});
module.exports = __toCommonJS(kalingapatnam_exports);

// src/shared/bookingLinks.ts
function appendBookingLinks(baseLinks, props) {
  const base = (props.basePath || "").replace(/\/$/, "");
  const result = [...baseLinks];
  const seen = new Set(result.map((l) => l.href));
  const add = (label, path) => {
    const href = `${base}${path}`;
    if (!seen.has(href)) {
      seen.add(href);
      result.push({ label, href });
    }
  };
  if (props.enableTableBooking) add("Book Table", "/book-table");
  if (props.enableCateringBooking) add("Catering", "/book-catering");
  if (props.enableFranchiseBooking) add("Franchise", "/book-franchise");
  return result;
}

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

// src/shared/flagships/kalingapatnam.tsx
var import_react = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var KP_CSS = `
.kp-scope {
  --kp-maroon: #4a0e14;
  --kp-maroon-deep: #2b070b;
  --kp-ivory: #fbf7ee;
  --kp-ivory-2: #f3ecdc;
  --kp-gold: #c89d54;
  --kp-gold-soft: rgba(200, 157, 84, 0.28);
  --kp-ink: #1f1410;
  --kp-muted: #6b564a;
  font-family: var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif);
  color: var(--body-color, var(--kp-ink));
}
.kp-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.kp-hd {
  background: var(--section-bg, var(--kp-ivory));
  border-bottom: 1px solid rgba(74, 14, 20, 0.14);
  color: var(--heading-color, var(--kp-maroon));
}
.kp-hd-row {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px 10px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
}
.kp-hd-where {
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--body-color, var(--kp-muted));
  font-weight: 600;
}
.kp-hd-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--heading-color, var(--kp-maroon));
}
.kp-hd-logo img {
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 999px;
}
.kp-hd-brand {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.kp-hd-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
}
.kp-hd-since {
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--kp-gold);
  font-weight: 600;
}
.kp-hd-nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 28px;
  padding: 10px 24px 14px;
  border-top: 1px solid rgba(74, 14, 20, 0.08);
}
.kp-hd-nav a {
  font-size: 11.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--body-color, var(--kp-ink));
  font-weight: 600;
  transition: color 0.2s ease;
}
.kp-hd-nav a:hover {
  color: var(--kp-maroon);
}
.kp-hd-burger {
  display: none;
  background: transparent;
  border: 1px solid rgba(74, 14, 20, 0.25);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 16px;
  line-height: 1;
  color: var(--heading-color, var(--kp-maroon));
  cursor: pointer;
}
.kp-hd-mobile-drawer {
  display: none;
  padding: 12px 24px 16px;
  border-top: 1px solid rgba(74, 14, 20, 0.08);
  flex-direction: column;
  gap: 10px;
}
.kp-hd-mobile-drawer a {
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--body-color, var(--kp-ink));
  font-weight: 600;
  padding: 6px 0;
}
@media (max-width: 720px) {
  .kp-hd-nav { display: none; }
  .kp-hd-since { display: none; }
  .kp-hd-burger { display: inline-flex; align-items: center; justify-content: center; }
  .kp-hd-mobile-drawer.is-open { display: flex; }
}
.kp-btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--kp-gold));
  color: var(--btn-text, #1f1410);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  border: 1px solid rgba(200, 157, 84, 0.6);
  transition: transform 0.2s ease, filter 0.2s ease;
}
.kp-btn-gold:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}
.kp-btn-wine {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 26px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--kp-maroon));
  color: var(--btn-text, var(--kp-ivory));
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.2s ease, filter 0.2s ease;
}
.kp-btn-wine:hover {
  transform: translateY(-1px);
  filter: brightness(1.12);
}
.kp-hero {
  position: relative;
  min-height: clamp(440px, 64vh, 620px);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
  padding: 56px 24px;
  background: var(--section-bg, radial-gradient(circle at 50% 30%, #64151e 0%, var(--kp-maroon-deep) 78%));
  color: #fbf7ee;
}
.kp-hero-bg {
  position: absolute;
  inset: 0;
  opacity: 0.34;
  pointer-events: none;
}
.kp-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.kp-gilt-frame {
  position: absolute;
  inset: 22px;
  border: 1px solid var(--kp-gold-soft);
  pointer-events: none;
}
.kp-gilt-frame::after {
  content: '';
  position: absolute;
  inset: 6px;
  border: 1px solid rgba(200, 157, 84, 0.14);
}
.kp-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 780px;
  margin: 0 auto;
}
.kp-eyebrow {
  font-size: 11.5px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--kp-gold);
  font-weight: 600;
  margin: 0 0 18px;
}
.kp-hero-h {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2.6rem, 6vw, 4.9rem);
  line-height: 1.04;
  font-weight: 500;
  margin: 0 0 22px;
  color: var(--heading-color, #fbf7ee);
}
.kp-hero-h em {
  font-style: italic;
  color: var(--kp-gold);
}
.kp-hero-sub {
  font-size: 16.5px;
  line-height: 1.68;
  color: var(--body-color, rgba(251, 247, 238, 0.84));
  max-width: 560px;
  margin: 0 auto 32px;
}
.kp-sec {
  padding: 80px 24px;
  background: var(--section-bg, var(--kp-ivory));
}
.kp-sec-alt {
  padding: 80px 24px;
  background: var(--section-bg, var(--kp-ivory-2));
}
.kp-wrap {
  max-width: 1180px;
  margin: 0 auto;
}
.kp-sec-head {
  margin-bottom: 44px;
}
.kp-sec-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2rem, 4vw, 3.1rem);
  line-height: 1.1;
  font-weight: 500;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 12px;
}
.kp-sec-body {
  font-size: 15.5px;
  line-height: 1.65;
  color: var(--body-color, var(--kp-muted));
  max-width: 640px;
  margin: 0;
}
.kp-grid-4 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 4), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
.kp-grid-3 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 3), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
@media (max-width: 960px) {
  .kp-grid-4, .kp-grid-3 {
    grid-template-columns: repeat(var(--grid-cols-md, 2), minmax(0, 1fr));
  }
  .kp-hd-row {
    grid-template-columns: 1fr auto;
  }
  .kp-hd-where { display: none; }
}
@media (max-width: 600px) {
  .kp-grid-4, .kp-grid-3 {
    grid-template-columns: repeat(var(--grid-cols-sm, 1), minmax(0, 1fr));
  }
}
.kp-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, rgba(74, 14, 20, 0.12));
  border-radius: var(--card-radius, 12px);
  padding: 20px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.kp-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(43, 7, 11, 0.08);
}
.kp-dish-img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 14px;
  background: #ede4d2;
}
.kp-dish-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 22px;
  font-weight: 600;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 6px;
}
.kp-dish-desc {
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--body-color, var(--kp-muted));
  margin: 0 0 12px;
}
.kp-dish-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: var(--kp-maroon);
}
.kp-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  margin-right: 6px;
  background: #2f7d47;
}
.kp-dot.nv {
  background: #9e2a2b;
}
.kp-quote-hero {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 44px;
}
.kp-quote-hero blockquote {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  font-style: italic;
  line-height: 1.35;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 14px;
}
.kp-ftr {
  background: var(--section-bg, #23070a);
  color: #f3ecdc;
  padding: 64px 24px 36px;
  border-top: 2px solid var(--kp-gold);
}
.kp-ftr-grid {
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 36px;
  border-bottom: 1px solid rgba(200, 157, 84, 0.22);
}
@media (max-width: 768px) {
  .kp-ftr-grid { grid-template-columns: 1fr; }
}
.kp-ftr-h {
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--kp-gold);
  margin: 0 0 14px;
  font-weight: 700;
}
.kp-ftr a, .kp-ftr span {
  display: block;
  font-size: 14px;
  line-height: 1.8;
  color: rgba(243, 236, 220, 0.8);
  text-decoration: none;
}
.kp-ftr a:hover { color: var(--kp-gold); }
`;
function StyleTag() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("style", { children: KP_CSS });
}
function KalingapatnamHeader(props) {
  const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
  const brandName = props.brandName || "New Kalingapatnam";
  const brandSub = props.brandSub || "Manikonda \xB7 Hyderabad";
  const since = props.since || "Est. 2025";
  const navLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#why" },
    { label: "Signatures", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "kp-scope kp-hd", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-hd-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "kp-hd-where", children: brandSub }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: "#top", className: "kp-hd-logo", children: [
        props.logoUrl && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: props.logoUrl, alt: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "kp-hd-brand", children: brandName })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-hd-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "kp-hd-since", children: since }),
        props.ctaText && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-gold", children: [
          props.ctaText,
          " \u2192"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "kp-hd-burger",
            "aria-label": "Toggle navigation menu",
            "aria-expanded": menuOpen,
            onClick: () => setMenuOpen((v) => !v),
            children: menuOpen ? "\u2715" : "\u2630"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("nav", { className: "kp-hd-nav", "aria-label": "Main", children: navLinks.map((link, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: link.href || "#", children: link.label }, i)) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("nav", { className: `kp-hd-mobile-drawer ${menuOpen ? "is-open" : ""}`, "aria-label": "Mobile navigation", children: navLinks.map((link, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: link.href || "#", onClick: () => setMenuOpen(false), children: link.label }, i)) })
  ] });
}
function KalingapatnamHero(props) {
  const headline = String(props.headline || "Honest food,\ncrafted with care.");
  const parts = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "kp-scope kp-hero", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    props.heroImage && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "kp-hero-bg", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: props.heroImage, alt: "", "aria-hidden": "true" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "kp-gilt-frame", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-hero-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-eyebrow", children: props.eyebrow || "New Kalingapatnam \xB7 Heritage Kitchen" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h1", { className: "kp-hero-h", children: [
        parts[0],
        parts[1] && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("em", { children: parts[1] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-hero-sub", children: props.subline || "Freshly prepared dum biryani, coastal spices, and warm family dining." }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-gold", children: [
        props.ctaText || "Order Direct",
        " \u2192"
      ] }) })
    ] })
  ] });
}
function KalingapatnamWhy(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { icon: "01", title: "Slow-Simmered Craft", description: "Whole spices roasted in-house each morning for authentic depth." },
    { icon: "02", title: "Zero Commission", description: "Order direct from our kitchen without third-party markups." },
    { icon: "03", title: "Family Portions", description: "Generous plates designed to bring everyone around the table." }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "kp-scope kp-sec-alt", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-sec-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-eyebrow", children: props.label || "Our Story \xB7 \u0C2E\u0C3E \u0C15\u0C25" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "kp-sec-title", children: props.title || "From our kitchen to your table." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-sec-body", children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "kp-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("article", { className: "kp-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "12px", fontWeight: 700, letterSpacing: "0.16em", color: "#c89d54", marginBottom: "10px" }, children: item.icon || `0${idx + 1}` }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "kp-dish-title", children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-dish-desc", style: { marginBottom: 0 }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function KalingapatnamMenu(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { name: "Kalingapatnam Dum Biryani", badge: "House Signature", price: "\u20B9360", veg: false, description: "Aged basmati layered over slow-braised spiced meat and saffron." },
    { name: "Guntur Mirchi Kodi", badge: "Chef Special", price: "\u20B9310", veg: false, description: "Crisp-seared chicken tossed with roasted Guntur chilies and curry leaf." },
    { name: "Paneer Vepudu", badge: "Vegetarian", price: "\u20B9280", veg: true, description: "Golden cottage cheese cubes wok-tossed with crushed black pepper." },
    { name: "Royyala Iguru", badge: "Coastal Classic", price: "\u20B9420", veg: false, description: "Coastal prawns simmered in caramelized onion and ginger masala." }
  ];
  const [filter, setFilter] = (0, import_react.useState)("all");
  const filtered = filter === "veg" ? items.filter((i) => i.veg === true) : items;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "kp-scope kp-sec", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-sec-head", style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-eyebrow", children: props.label || "Signatures \xB7 \u0C2E\u0C3E \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C2F\u0C47\u0C15\u0C24\u0C32\u0C41" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "kp-sec-title", children: props.title || "Plates to begin with." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", gap: "8px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setFilter("all"),
              style: {
                padding: "7px 14px",
                borderRadius: "999px",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                border: "1px solid #4a0e14",
                background: filter === "all" ? "#4a0e14" : "transparent",
                color: filter === "all" ? "#fbf7ee" : "#4a0e14"
              },
              children: "All Plates"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              onClick: () => setFilter("veg"),
              style: {
                padding: "7px 14px",
                borderRadius: "999px",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                border: "1px solid #4a0e14",
                background: filter === "veg" ? "#4a0e14" : "transparent",
                color: filter === "veg" ? "#fbf7ee" : "#4a0e14"
              },
              children: "Veg Only"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "kp-grid-4", children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("article", { className: "kp-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: item.image, alt: item.name, className: "kp-dish-img", loading: "lazy" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "kp-dish-title", children: item.name }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-dish-desc", children: item.description }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-dish-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { className: `kp-dot ${item.veg ? "" : "nv"}` }),
            item.badge || (item.veg ? "Veg" : "Signature")
          ] }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: item.price })
        ] })
      ] }, idx)) }),
      props.ctaText && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { marginTop: "36px", textAlign: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-wine", children: [
        props.ctaText,
        " \u2192"
      ] }) })
    ] })
  ] });
}
function KalingapatnamTestimonials(props) {
  const list = Array.isArray(props.testimonials) ? props.testimonials : [
    { quote: "The dum biryani has that unmistakable homemade aroma \u2014 every grain separate and rich.", name: "Karthik R.", role: "Google Review" },
    { quote: "Warm service and coastal starters that taste genuinely authentic.", name: "Meenakshi S.", role: "Local Guide" },
    { quote: "Our go-to spot for weekend family dinners in Manikonda.", name: "Vikram N.", role: "Verified Guest" }
  ];
  const featured = list[0];
  const rest = list.slice(1);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "kp-scope kp-sec-alt", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-wrap", children: [
      featured && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figure", { className: "kp-quote-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-eyebrow", children: props.label || "From Our Guests \xB7 \u0C05\u0C24\u0C3F\u0C25\u0C41\u0C32 \u0C2E\u0C3E\u0C1F" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("blockquote", { children: [
          "\u201C",
          featured.quote || featured.text,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("figcaption", { style: { fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b564a" }, children: featured.name || featured.author })
      ] }),
      rest.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "kp-grid-3", children: rest.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figure", { className: "kp-card", style: { margin: 0 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.6, margin: "0 0 12px", color: "var(--body-color, #1f1410)" }, children: [
          "\u201C",
          item.quote || item.text,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("figcaption", { style: { fontSize: "12px", fontWeight: 700, color: "#4a0e14" }, children: item.name || item.author })
      ] }, idx)) })
    ] })
  ] });
}
function KalingapatnamFooter(props) {
  const brandName = props.brandName || "New Kalingapatnam Restaurant";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#why" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { className: "kp-scope kp-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "kp-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "kp-serif", style: { fontSize: "26px", color: "#fbf7ee", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(243, 236, 220, 0.78)", maxWidth: "340px" }, children: props.tagline || "Multi-cuisine dining rooted in coastal Andhra & Hyderabadi hospitality." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-ftr-h", children: "Explore" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "kp-ftr-h", children: "Visit" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "1180px", margin: "20px auto 0", fontSize: "12px", color: "rgba(243, 236, 220, 0.55)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/kalingapatnam-header/index.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Component(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(KalingapatnamHeader, { ...props });
}

// src/components/kalingapatnam-hero/index.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Component2(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(KalingapatnamHero, { ...props });
}

// src/components/kalingapatnam-why/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function Component3(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(KalingapatnamWhy, { ...props });
}

// src/components/kalingapatnam-menu/index.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Component4(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(KalingapatnamMenu, { ...props });
}

// src/components/kalingapatnam-testimonials/index.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Component5(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(KalingapatnamTestimonials, { ...props });
}

// src/components/kalingapatnam-footer/index.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function Component6(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(KalingapatnamFooter, { ...props });
}

// src/entries/themes/kalingapatnam.ts
var KalingapatnamHeader2 = withStyleProps(Component, "KalingapatnamHeader");
var KalingapatnamHero2 = withStyleProps(Component2, "KalingapatnamHero");
var KalingapatnamWhy2 = withStyleProps(Component3, "KalingapatnamWhy");
var KalingapatnamMenu2 = withStyleProps(Component4, "KalingapatnamMenu");
var KalingapatnamTestimonials2 = withStyleProps(Component5, "KalingapatnamTestimonials");
var KalingapatnamFooter2 = withStyleProps(Component6, "KalingapatnamFooter");
//# sourceMappingURL=kalingapatnam.cjs.map
