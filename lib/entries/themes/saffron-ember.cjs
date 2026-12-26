var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/entries/themes/saffron-ember.ts
var saffron_ember_exports = {};
__export(saffron_ember_exports, {
  SaffronEmberFooter: () => SaffronEmberFooter2,
  SaffronEmberHeader: () => SaffronEmberHeader2,
  SaffronEmberHero: () => SaffronEmberHero2,
  SaffronEmberMenu: () => SaffronEmberMenu2,
  SaffronEmberTestimonials: () => SaffronEmberTestimonials2,
  SaffronEmberWhy: () => SaffronEmberWhy2
});
module.exports = __toCommonJS(saffron_ember_exports);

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

// src/shared/flagships/saffronEmber.tsx
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
var SE_CSS = `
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
`;
function StyleTag() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("style", { children: SE_CSS });
}
function SaffronEmberHeader(props) {
  const brandName = props.brandName || "Saffron & Ember";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Philosophy", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "se-scope se-nav", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-nav-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.homeUrl || "#top", className: "se-brand", children: [
        props.logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: props.logoUrl, alt: brandName, style: { height: "38px", objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-mark", children: brandName.charAt(0) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-serif", style: { fontSize: "21px", fontWeight: 600 }, children: brandName }),
          props.brandSub && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "10.5px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c" }, children: props.brandSub })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-links", children: navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: l.href || "#", children: l.label }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.ctaUrl || "#menu", className: "se-btn-gold", children: [
        props.ctaText || "Order Direct",
        " \u2192"
      ] })
    ] })
  ] });
}
function SaffronEmberHero(props) {
  const [tilt, setTilt] = (0, import_react.useState)({ x: 0, y: 0 });
  const headline = String(props.headline || "Fire, Smoke &\nSaffron Craft.");
  const lines = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "section",
    {
      className: "se-scope se-hero",
      onMouseMove: (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTilt({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 12,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 12
        });
      },
      onMouseLeave: () => setTilt({ x: 0, y: 0 }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-hero-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-eyebrow", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "se-dot" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.eyebrow || "Wood-Fired Hearth \xB7 Fine Dining" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "se-hero-h", children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react.default.Fragment, { children: [
              i === 1 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("em", { children: line }) : line,
              i < lines.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {})
            ] }, i)) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "se-hero-sub", children: props.subline || "Slow-fermented doughs, live oak embers, and hand-ground spices served directly from our hearth." }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", gap: "14px", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.ctaUrl || "#menu", className: "se-btn-gold", children: [
                props.ctaText || "Explore the Menu",
                " \u2192"
              ] }),
              props.secondaryCtaText && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: props.secondaryCtaUrl || "#why", className: "se-btn-ghost", children: props.secondaryCtaText })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-stats", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-stat-val", children: props.stat1Value || "48hr" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-stat-lbl", children: props.stat1Label || "Cold Fermentation" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-stat-val", children: props.stat2Value || "450\xB0C" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-stat-lbl", children: props.stat2Label || "Live Oak Hearth" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-stat-val", children: props.stat3Value || "4.9\u2605" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-stat-lbl", children: props.stat3Label || "Guest Rating" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "div",
            {
              className: "se-frame",
              style: {
                transform: `perspective(1200px) rotateY(${(tilt.x * 0.55).toFixed(2)}deg) rotateX(${(-tilt.y * 0.55).toFixed(2)}deg)`,
                transition: "transform 0.2s ease-out"
              },
              children: props.heroImage ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: props.heroImage, alt: props.eyebrow || "Saffron & Ember" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { aspectRatio: "4/5", background: "radial-gradient(circle at 50% 40%, #3a2714, #0b0a09)" } })
            }
          )
        ] })
      ]
    }
  );
}
function SaffronEmberWhy(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { icon: "01", title: "Live Oak Embers", description: "Every protein and flatbread is kissed by seasoned hardwood fire." },
    { icon: "02", title: "Saffron & Whole Spice", description: "Single-origin Kashmiri saffron steeped daily in warm clarified butter." },
    { icon: "03", title: "Zero Platform Markup", description: "Direct kitchen dispatch guarantees peak temperature and fair pricing." }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "se-scope se-sec", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "640px", marginBottom: "44px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-eyebrow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "se-dot" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.label || "Our Philosophy" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "se-title", children: props.title || "Crafted over live fire." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "15.5px", lineHeight: 1.65, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "12px", fontWeight: 700, letterSpacing: "0.2em", color: "#e5a93c", marginBottom: "12px" }, children: item.icon || `0${idx + 1}` }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "se-serif", style: { fontSize: "23px", fontWeight: 600, margin: "0 0 8px", color: "var(--heading-color, #f8f4ec)" }, children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, margin: 0, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function SaffronEmberMenu(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { name: "Smoked Saffron Lamb Chops", category: "Hearth", price: "\u20B9780", description: "48-hour marinated lamb rack finished over glowing oak embers." },
    { name: "Charred Burrata Kulcha", category: "Breads", price: "\u20B9440", description: "Blistered sourdough flatbread topped with truffle oil and chili." },
    { name: "Ember-Roasted Cauliflower", category: "Plates", price: "\u20B9390", description: "Tahini saffron glaze, toasted pine nuts, and pomegranate." }
  ];
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))];
  const [cat, setCat] = (0, import_react.useState)("All");
  const filtered = cat === "All" ? items : items.filter((i) => i.category === cat);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "se-scope se-sec-alt", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-eyebrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "se-dot" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.label || "Tasting & Hearth Menu" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "se-title", style: { marginBottom: 0 }, children: props.title || "From the Live Hearth" })
        ] }),
        categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            onClick: () => setCat(c),
            style: {
              padding: "7px 14px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              border: "1px solid rgba(229, 169, 60, 0.35)",
              background: cat === c ? "#e5a93c" : "transparent",
              color: cat === c ? "#14100b" : "#f8f4ec"
            },
            children: c
          },
          c
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-grid-3", children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "img",
          {
            src: item.image,
            alt: item.name,
            style: { width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "12px", marginBottom: "14px" },
            loading: "lazy"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", marginBottom: "8px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "se-serif", style: { fontSize: "22px", fontWeight: 600, margin: 0, color: "var(--heading-color, #f8f4ec)" }, children: item.name }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { color: "#e5a93c", fontWeight: 700, fontSize: "14px" }, children: item.price })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "13.5px", lineHeight: 1.6, margin: 0, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function SaffronEmberTestimonials(props) {
  const list = Array.isArray(props.testimonials) ? props.testimonials : [
    { text: "The smoky depth in every dish feels like an open-fire tasting room.", author: "Aarav V.", role: "Dining Critic", stars: 5 },
    { text: "Obsidian ambiance, attentive pacing, and extraordinary lamb chops.", author: "Neha R.", role: "Verified Guest", stars: 5 },
    { text: "Easily one of the finest wood-fired menus in the city.", author: "Dev K.", role: "Local Guide", stars: 5 }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "se-scope se-sec", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { textAlign: "center", marginBottom: "44px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-eyebrow", style: { justifyContent: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "se-dot" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.label || "Guest Impressions" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "se-title", children: "Voices around the hearth." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-grid-3", children: list.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "14px", color: "#e5a93c", marginBottom: "12px" }, children: "\u2605".repeat(t.stars || 5) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.65, margin: "0 0 16px", color: "var(--body-color, #f8f4ec)" }, children: [
          "\u201C",
          t.text || t.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "13px", fontWeight: 700, color: "#e5a93c" }, children: t.author || t.name }),
        t.role && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "12px", color: "rgba(248,244,236,0.56)" }, children: t.role })
      ] }, idx)) })
    ] })
  ] });
}
function SaffronEmberFooter(props) {
  const brandName = props.brandName || "Saffron & Ember";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Philosophy", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { className: "se-scope se-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "se-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "se-serif", style: { fontSize: "26px", color: "#f8f4ec", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(248,244,236,0.68)", maxWidth: "340px" }, children: props.tagline || "Wood-fired culinary craft & artisanal Indian dining." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c", fontWeight: 700, marginBottom: "12px" }, children: "Navigate" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c", fontWeight: 700, marginBottom: "12px" }, children: "Reservations" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "1220px", margin: "20px auto 0", fontSize: "12px", color: "rgba(248,244,236,0.48)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/saffron-ember-header/index.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Component(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(SaffronEmberHeader, { ...props });
}

// src/components/saffron-ember-hero/index.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Component2(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SaffronEmberHero, { ...props });
}

// src/components/saffron-ember-why/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function Component3(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SaffronEmberWhy, { ...props });
}

// src/components/saffron-ember-menu/index.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Component4(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SaffronEmberMenu, { ...props });
}

// src/components/saffron-ember-testimonials/index.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Component5(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SaffronEmberTestimonials, { ...props });
}

// src/components/saffron-ember-footer/index.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function Component6(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SaffronEmberFooter, { ...props });
}

// src/entries/themes/saffron-ember.ts
var SaffronEmberHeader2 = withStyleProps(Component, "SaffronEmberHeader");
var SaffronEmberHero2 = withStyleProps(Component2, "SaffronEmberHero");
var SaffronEmberWhy2 = withStyleProps(Component3, "SaffronEmberWhy");
var SaffronEmberMenu2 = withStyleProps(Component4, "SaffronEmberMenu");
var SaffronEmberTestimonials2 = withStyleProps(Component5, "SaffronEmberTestimonials");
var SaffronEmberFooter2 = withStyleProps(Component6, "SaffronEmberFooter");
//# sourceMappingURL=saffron-ember.cjs.map
