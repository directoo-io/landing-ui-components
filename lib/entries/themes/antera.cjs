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

// src/entries/themes/antera.ts
var antera_exports = {};
__export(antera_exports, {
  AnteraFooter: () => AnteraFooter2,
  AnteraHeader: () => AnteraHeader2,
  AnteraHero: () => AnteraHero2,
  AnteraMenu: () => AnteraMenu2,
  AnteraTestimonials: () => AnteraTestimonials2,
  AnteraWhy: () => AnteraWhy2
});
module.exports = __toCommonJS(antera_exports);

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

// src/shared/flagships/antera.tsx
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
var AK_CSS = `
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
`;
function StyleTag() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("style", { children: AK_CSS });
}
function AnteraHeader(props) {
  const brandName = props.brandName || "AnTeRa Kitchen & Bar";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Why Direct", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("nav", { className: "ak-scope ak-nav", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-nav-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.homeUrl || "#top", className: "ak-brand", children: [
        props.logoUrl && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: props.logoUrl, alt: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ak-brand-name", children: brandName })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-links", children: navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: l.href || "#", children: l.label }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.ctaUrl || "#menu", className: "ak-btn", children: [
        props.ctaText || "Order Direct",
        " \u2192"
      ] })
    ] })
  ] });
}
function AnteraHero(props) {
  const headline = String(props.headline || "Authentic Telugu\nCraft & Kitchen.");
  const lines = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "ak-scope ak-hero", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-hero-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-badge", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ak-pulse" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.eyebrow || "Direct Kitchen Ordering" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "ak-hero-h", children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react.default.Fragment, { children: [
          i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("em", { children: line }) : line,
          i < lines.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {})
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ak-hero-sub", children: props.subline || "Freshly cooked regional classics delivered straight from our kitchen to your table." }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: props.ctaUrl || "#menu", className: "ak-btn", children: [
          props.ctaText || "Explore Menu",
          " \u2192"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-hero-card", children: [
        props.heroImage ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: props.heroImage, alt: props.cardName || "Signature Dish" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { aspectRatio: "4/3", background: "linear-gradient(135deg, #2a1a0c, #5c3a1a)" } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-hero-card-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-serif", style: { fontSize: "22px", fontWeight: 600, color: "#1c1208" }, children: props.cardName || "AnTeRa Signature Kitchen" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "13.5px", color: "#6c5b49", marginTop: "4px" }, children: props.cardTagline || "Zero platform markups \xB7 Freshly packed" })
        ] })
      ] })
    ] })
  ] });
}
function AnteraWhy(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { icon: "\u2728", title: "Zero Commission Fees", description: "Every rupee goes to fresh ingredients and our kitchen team." },
    { icon: "\u{1F525}", title: "Cooked to Order", description: "Prepared only after you place your order \u2014 never sitting on a shelf." },
    { icon: "\u{1F6F5}", title: "30\u201340 Min Delivery", description: "Dedicated kitchen dispatch straight to your doorstep." }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "ak-scope ak-sec-warm", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "640px", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-label", children: props.label || "Why Order Direct" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "ak-title", children: props.title || "Skip the middleman." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "15.5px", lineHeight: 1.65, color: "var(--body-color, #6c5b49)" }, children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "26px", marginBottom: "12px" }, children: item.icon || "\u2726" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "ak-serif", style: { fontSize: "22px", fontWeight: 600, margin: "0 0 8px", color: "var(--heading-color, #1c1208)" }, children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.6, margin: 0, color: "var(--body-color, #6c5b49)" }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function AnteraMenu(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { name: "Raju Gari Kodi Pulao", price: "\u20B9395", category: "Pulao", veg: false, description: "Fragrant seeraga samba rice cooked with spiced country chicken." },
    { name: "Avakaya Paneer Tikka", price: "\u20B9325", category: "Starters", veg: true, description: "Char-grilled cottage cheese glazed with house mango pickle spice." },
    { name: "Natu Kodi Fry", price: "\u20B9410", category: "Starters", veg: false, description: "Slow-roasted country chicken with curry leaves and cracked pepper." }
  ];
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))];
  const [activeCat, setActiveCat] = (0, import_react.useState)("All");
  const visible = activeCat === "All" ? items : items.filter((i) => i.category === activeCat);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "ak-scope ak-sec", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px", marginBottom: "36px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-label", children: props.label || "Signature Menu" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "ak-title", style: { marginBottom: 0 }, children: props.title || "Kitchen Favorites" })
        ] }),
        categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            onClick: () => setActiveCat(cat),
            style: {
              padding: "7px 14px",
              borderRadius: "999px",
              fontSize: "12.5px",
              fontWeight: 600,
              cursor: "pointer",
              border: "1px solid rgba(180, 123, 43, 0.35)",
              background: activeCat === cat ? "#1c1208" : "transparent",
              color: activeCat === cat ? "#fdfaf3" : "#1c1208"
            },
            children: cat
          },
          cat
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-grid-3", children: visible.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "img",
          {
            src: item.image,
            alt: item.name,
            style: { width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "10px", marginBottom: "14px" },
            loading: "lazy"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", marginBottom: "6px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "ak-serif", style: { fontSize: "21px", fontWeight: 600, margin: 0, color: "var(--heading-color, #1c1208)" }, children: item.name }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontWeight: 700, fontSize: "14px", color: "#b47b2b" }, children: item.price })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "13.5px", lineHeight: 1.55, color: "var(--body-color, #6c5b49)", margin: 0 }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function AnteraTestimonials(props) {
  const list = Array.isArray(props.testimonials) ? props.testimonials : [
    { text: "Best Telugu fine dining in Jubilee Hills \u2014 the pulao is unmatched.", author: "Srinivas K.", role: "Regular Guest", stars: 5 },
    { text: "Direct ordering was fast and the food arrived piping hot.", author: "Ananya M.", role: "Verified Order", stars: 5 },
    { text: "Warm hospitality and bold coastal flavors every single visit.", author: "Rahul D.", role: "Local Guide", stars: 5 }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "ak-scope ak-sec-warm", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { textAlign: "center", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-label", children: props.label || "Guest Reviews" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h2", { className: "ak-title", children: [
          "What our guests ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("em", { children: "say." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-grid-3", children: list.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "14px", color: "#b47b2b", marginBottom: "10px" }, children: "\u2605".repeat(t.stars || 5) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.65, color: "var(--body-color, #1c1208)", margin: "0 0 16px" }, children: [
          "\u201C",
          t.text || t.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "13px", fontWeight: 700, color: "#1c1208" }, children: t.author || t.name }),
        t.role && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "12px", color: "#6c5b49" }, children: t.role })
      ] }, idx)) })
    ] })
  ] });
}
function AnteraFooter(props) {
  const brandName = props.brandName || "AnTeRa Kitchen & Bar";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Why Direct", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { className: "ak-scope ak-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ak-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ak-serif", style: { fontSize: "26px", color: "#fdfaf3", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(245, 239, 224, 0.72)", maxWidth: "340px" }, children: props.tagline || "Fresh food, zero commission, kitchen to doorstep." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#d6a456", fontWeight: 700, marginBottom: "12px" }, children: "Explore" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#d6a456", fontWeight: 700, marginBottom: "12px" }, children: "Contact" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "1200px", margin: "20px auto 0", fontSize: "12px", color: "rgba(245, 239, 224, 0.5)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/antera-header/index.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Component(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(AnteraHeader, { ...props });
}

// src/components/antera-hero/index.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Component2(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AnteraHero, { ...props });
}

// src/components/antera-why/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function Component3(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AnteraWhy, { ...props });
}

// src/components/antera-menu/index.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Component4(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(AnteraMenu, { ...props });
}

// src/components/antera-testimonials/index.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Component5(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AnteraTestimonials, { ...props });
}

// src/components/antera-footer/index.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function Component6(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AnteraFooter, { ...props });
}

// src/entries/themes/antera.ts
var AnteraHeader2 = withStyleProps(Component, "AnteraHeader");
var AnteraHero2 = withStyleProps(Component2, "AnteraHero");
var AnteraWhy2 = withStyleProps(Component3, "AnteraWhy");
var AnteraMenu2 = withStyleProps(Component4, "AnteraMenu");
var AnteraTestimonials2 = withStyleProps(Component5, "AnteraTestimonials");
var AnteraFooter2 = withStyleProps(Component6, "AnteraFooter");
//# sourceMappingURL=antera.cjs.map
