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

// src/entries/themes/maryadaramanna.ts
var maryadaramanna_exports = {};
__export(maryadaramanna_exports, {
  MaryadaramannaFooter: () => MaryadaramannaFooter,
  MaryadaramannaHeader: () => MaryadaramannaHeader,
  MaryadaramannaHero: () => MaryadaramannaHero,
  MaryadaramannaMenu: () => MaryadaramannaMenu,
  MaryadaramannaTestimonials: () => MaryadaramannaTestimonials,
  MaryadaramannaWhy: () => MaryadaramannaWhy
});
module.exports = __toCommonJS(maryadaramanna_exports);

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

// src/shared/themePresets.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var THEME_PRESETS = {
  antera: {
    id: "antera",
    label: "AnTeRa (Warm Cream & Gold)",
    bg: "#fdfaf3",
    surface: "#ffffff",
    primary: "#1c4b27",
    accent: "#c9a227",
    text: "#1e1814",
    muted: "#6b5e54",
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  "saffron-ember": {
    id: "saffron-ember",
    label: "Saffron & Ember (Dark Fine Dining)",
    bg: "#0f0b09",
    surface: "#1b1410",
    primary: "#d97706",
    accent: "#f59e0b",
    text: "#f6eddc",
    muted: "#b8a99a",
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  kalingapatnam: {
    id: "kalingapatnam",
    label: "New Kalingapatnam (Heritage Maroon & Gold)",
    bg: "#f7f1e5",
    surface: "#ffffff",
    primary: "#6b1d2f",
    accent: "#d9b45f",
    text: "#231618",
    muted: "#6d585a",
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Jost', system-ui, sans-serif"
  },
  "le-tosoro": {
    id: "le-tosoro",
    label: "Le Tosoro (Artisanal Espresso)",
    bg: "#faf5ee",
    surface: "#ffffff",
    primary: "#4a2c18",
    accent: "#c88a4b",
    text: "#2a1810",
    muted: "#6d5548",
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  seadock: {
    id: "seadock",
    label: "Seadock (Coastal Navy & Gold)",
    bg: "#081826",
    surface: "#0e2439",
    primary: "#e0b251",
    accent: "#2ea3b7",
    text: "#f3f7fa",
    muted: "#9eb5c7",
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  maryadaramanna: {
    id: "maryadaramanna",
    label: "Maryadaramanna (Royal Crimson)",
    bg: "#fff8f0",
    surface: "#ffffff",
    primary: "#b91c1c",
    accent: "#d97706",
    text: "#1c1917",
    muted: "#57534e",
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  "refined-one": {
    id: "refined-one",
    label: "4M Biryani House (Modern Dark)",
    bg: "#111827",
    surface: "#1f2937",
    primary: "#f59e0b",
    accent: "#10b981",
    text: "#f9fafb",
    muted: "#9ca3af",
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Inter', system-ui, sans-serif"
  }
};
function ThemedHeader({
  themeKey,
  brandName = "Restaurant Brand",
  tagline,
  ctaLabel = "Order Now",
  ctaUrl = "#menu",
  homeUrl,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  const bookingLinks = appendBookingLinks([], {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "header",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        borderBottom: `1px solid color-mix(in srgb, ${t.text} 12%, transparent)`,
        padding: "1rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          style: {
            maxWidth: "var(--section-container-max-width, 1200px)",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { href: homeUrl || "#top", style: { textDecoration: "none", color: "inherit" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "div",
                {
                  style: {
                    fontFamily: `var(--section-font-family, ${t.fontHeading})`,
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    color: `var(--section-heading-color, ${t.primary})`
                  },
                  children: brandName
                }
              ),
              tagline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: "0.75rem", color: t.muted }, children: tagline })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }, children: [
              bookingLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { style: { display: "flex", alignItems: "center", gap: "1rem" }, children: bookingLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "a",
                {
                  href: l.href,
                  style: {
                    color: `var(--brand-text, ${t.text})`,
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    opacity: 0.85
                  },
                  children: l.label
                },
                l.href
              )) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "a",
                {
                  href: ctaUrl,
                  style: {
                    background: `var(--btn-bg, ${t.primary})`,
                    color: `var(--btn-text, #ffffff)`,
                    padding: "0.6rem 1.25rem",
                    borderRadius: "var(--radius-button, 9999px)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    textDecoration: "none"
                  },
                  children: ctaLabel
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function ThemedHero({
  themeKey,
  eyebrow,
  headline = "Crafted with Heritage & Passion",
  subline = "Authentic dishes prepared fresh every day.",
  ctaText = "Explore Menu",
  ctaUrl = "#menu",
  heroImage
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4.5rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          style: {
            maxWidth: "var(--section-container-max-width, 1200px)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: heroImage ? "repeat(auto-fit, minmax(280px, 1fr))" : "1fr",
            gap: "2.5rem",
            alignItems: "center"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "span",
                {
                  style: {
                    display: "inline-block",
                    padding: "0.3rem 0.85rem",
                    borderRadius: "var(--radius-button, 9999px)",
                    background: `color-mix(in srgb, ${t.accent} 20%, transparent)`,
                    color: t.primary,
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "1rem"
                  },
                  children: eyebrow
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "h1",
                {
                  style: {
                    fontFamily: `var(--section-font-family, ${t.fontHeading})`,
                    fontSize: "var(--section-heading-size, clamp(2.25rem, 5vw, 3.75rem))",
                    fontWeight: "var(--section-heading-weight, 700)",
                    lineHeight: 1.08,
                    margin: "0 0 1rem 0",
                    color: `var(--section-heading-color, ${t.text})`
                  },
                  children: headline
                }
              ),
              subline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "p",
                {
                  style: {
                    fontSize: "var(--section-body-size, 1.08rem)",
                    lineHeight: 1.65,
                    color: `var(--brand-muted, ${t.muted})`,
                    maxWidth: "600px",
                    margin: "0 0 1.75rem 0"
                  },
                  children: subline
                }
              ),
              ctaText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "a",
                {
                  href: ctaUrl,
                  style: {
                    display: "inline-block",
                    background: `var(--btn-bg, ${t.primary})`,
                    color: `var(--btn-text, #ffffff)`,
                    padding: "0.85rem 1.85rem",
                    borderRadius: "var(--radius-button, 9999px)",
                    fontWeight: 600,
                    textDecoration: "none"
                  },
                  children: ctaText
                }
              )
            ] }),
            heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { borderRadius: "var(--radius-card, 1rem)", overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: headline, style: { width: "100%", height: "360px", objectFit: "cover", display: "block" } }) })
          ]
        }
      )
    }
  );
}
function ThemedWhyUs({
  themeKey,
  label = "Why Choose Us",
  title = "Our Culinary Promise",
  cards = []
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: t.accent, marginBottom: "0.5rem" }, children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "h2",
          {
            style: {
              fontFamily: `var(--section-font-family, ${t.fontHeading})`,
              fontSize: "2.1rem",
              margin: "0 0 2rem 0",
              color: `var(--section-heading-color, ${t.text})`
            },
            children: title
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "platform-grid", children: cards.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "article",
          {
            style: {
              background: `var(--brand-surface, ${t.surface})`,
              borderRadius: "var(--radius-card, 1rem)",
              padding: "1.5rem",
              border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: "1.5rem", marginBottom: "0.75rem" }, children: c.icon || "\u2726" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { style: { margin: "0 0 0.5rem 0", fontFamily: t.fontHeading, fontSize: "1.25rem" }, children: c.title }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0, color: t.muted, fontSize: "0.95rem", lineHeight: 1.55 }, children: c.description || c.desc })
            ]
          },
          idx
        )) })
      ] })
    }
  );
}
function ThemedMenu({
  themeKey,
  heading = "Signature Menu",
  subtitle,
  items = []
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "section",
    {
      id: "menu",
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "h2",
          {
            style: {
              fontFamily: `var(--section-font-family, ${t.fontHeading})`,
              fontSize: "2.1rem",
              margin: "0 0 0.5rem 0",
              color: `var(--section-heading-color, ${t.text})`
            },
            children: heading
          }
        ),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: "0 0 2rem 0", color: t.muted }, children: subtitle }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "article",
          {
            style: {
              background: `var(--brand-surface, ${t.surface})`,
              borderRadius: "var(--radius-card, 1rem)",
              padding: "1.5rem",
              border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "0.5rem" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { style: { margin: 0, fontFamily: t.fontHeading, fontSize: "1.2rem" }, children: item.title || item.name }),
                item.price && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontWeight: 700, color: t.primary }, children: item.price })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0, color: t.muted, fontSize: "0.92rem", lineHeight: 1.55 }, children: item.description || item.desc })
            ]
          },
          idx
        )) })
      ] })
    }
  );
}
function ThemedTestimonials({
  themeKey,
  heading = "Guest Reviews",
  reviews = []
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "h2",
          {
            style: {
              fontFamily: `var(--section-font-family, ${t.fontHeading})`,
              fontSize: "2.1rem",
              margin: "0 0 2rem 0",
              color: `var(--section-heading-color, ${t.text})`
            },
            children: heading
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "platform-grid", children: reviews.map((r, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "blockquote",
          {
            style: {
              margin: 0,
              background: `var(--brand-surface, ${t.surface})`,
              borderRadius: "var(--radius-card, 1rem)",
              padding: "1.5rem",
              border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { margin: "0 0 1rem 0", fontStyle: "italic", lineHeight: 1.6 }, children: [
                "\u201C",
                r.quote || r.text,
                "\u201D"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { style: { fontSize: "0.85rem", fontWeight: 700, color: t.primary }, children: [
                r.author || "Guest",
                " ",
                r.role ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { color: t.muted, fontWeight: 400 }, children: [
                  "\u2014 ",
                  r.role
                ] }) : null
              ] })
            ]
          },
          idx
        )) })
      ] })
    }
  );
}
function ThemedFooter({
  themeKey,
  brandName = "Restaurant Brand",
  copyright = "\xA9 2026 All rights reserved.",
  address,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  const bookingLinks = appendBookingLinks([], {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "footer",
    {
      style: {
        background: `var(--section-bg, ${t.surface})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "2.5rem 1.5rem",
        borderTop: `1px solid color-mix(in srgb, ${t.text} 12%, transparent)`,
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          style: {
            maxWidth: "var(--section-container-max-width, 1200px)",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "1rem",
            fontSize: "0.88rem"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { style: { fontFamily: t.fontHeading, fontSize: "1.1rem", color: t.primary }, children: brandName }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { color: t.muted, marginTop: "0.25rem" }, children: copyright })
            ] }),
            bookingLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }, children: bookingLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: l.href, style: { color: t.muted, textDecoration: "none" }, children: l.label }, l.href)) }),
            address && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { color: t.muted }, children: address })
          ]
        }
      )
    }
  );
}

// src/shared/withStyleProps.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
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
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Wrapped, { ...rest });
    }
    const styleVars = resolveStyleVars(rootStyles, cardStyles, styleOverrides);
    const mergedStyle = {
      ...styleVars,
      ...style,
      ...styles
    };
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className, style: mergedStyle, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Wrapped, { ...rest }) });
  };
  StyledComponent.displayName = displayName || Wrapped.displayName || Wrapped.name || "StyledComponent";
  return StyledComponent;
}

// src/components/maryadaramanna-header/index.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Component(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ThemedHeader, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-hero/index.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Component2(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ThemedHero, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-why/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function Component3(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ThemedWhyUs, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-menu/index.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Component4(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ThemedMenu, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-testimonials/index.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Component5(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ThemedTestimonials, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-footer/index.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function Component6(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ThemedFooter, { themeKey: "maryadaramanna", ...props });
}

// src/entries/themes/maryadaramanna.ts
var MaryadaramannaHeader = withStyleProps(Component, "MaryadaramannaHeader");
var MaryadaramannaHero = withStyleProps(Component2, "MaryadaramannaHero");
var MaryadaramannaWhy = withStyleProps(Component3, "MaryadaramannaWhy");
var MaryadaramannaMenu = withStyleProps(Component4, "MaryadaramannaMenu");
var MaryadaramannaTestimonials = withStyleProps(Component5, "MaryadaramannaTestimonials");
var MaryadaramannaFooter = withStyleProps(Component6, "MaryadaramannaFooter");
//# sourceMappingURL=maryadaramanna.cjs.map
