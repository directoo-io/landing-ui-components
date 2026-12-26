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

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ACETERNITY_CSS: () => ACETERNITY_CSS,
  Acet3dGallery: () => Acet3dGallery,
  AcetAuroraHero: () => AcetAuroraHero,
  AcetBentoGrid: () => AcetBentoGrid,
  AcetGlowCards: () => AcetGlowCards,
  AcetLampHero: () => AcetLampHero,
  AcetMovingCards: () => AcetMovingCards,
  AcetSpotlightHero: () => AcetSpotlightHero,
  AceternityStyleOnce: () => AceternityStyleOnce,
  AnteraFooter: () => AnteraFooter2,
  AnteraHeader: () => AnteraHeader2,
  AnteraHero: () => AnteraHero2,
  AnteraMenu: () => AnteraMenu2,
  AnteraTestimonials: () => AnteraTestimonials2,
  AnteraWhy: () => AnteraWhy2,
  BookingForm: () => BookingForm2,
  ChefsTableStory: () => ChefsTableStory2,
  CtaBanner: () => CtaBanner2,
  EditorialBentoGallery: () => EditorialBentoGallery2,
  HeroCoastal: () => HeroCoastal2,
  KalingapatnamFooter: () => KalingapatnamFooter2,
  KalingapatnamHeader: () => KalingapatnamHeader2,
  KalingapatnamHero: () => KalingapatnamHero2,
  KalingapatnamMenu: () => KalingapatnamMenu2,
  KalingapatnamTestimonials: () => KalingapatnamTestimonials2,
  KalingapatnamWhy: () => KalingapatnamWhy2,
  KineticMarqueeStrip: () => KineticMarqueeStrip2,
  LeTosoroFooter: () => LeTosoroFooter,
  LeTosoroHeader: () => LeTosoroHeader,
  LeTosoroHero: () => LeTosoroHero,
  LeTosoroMenu: () => LeTosoroMenu,
  LeTosoroTestimonials: () => LeTosoroTestimonials,
  LeTosoroWhy: () => LeTosoroWhy,
  MagicBorderBeam: () => MagicBorderBeam,
  MagicNumberTicker: () => MagicNumberTicker,
  MagicShimmerCta: () => MagicShimmerCta,
  MaryadaramannaFooter: () => MaryadaramannaFooter,
  MaryadaramannaHeader: () => MaryadaramannaHeader,
  MaryadaramannaHero: () => MaryadaramannaHero,
  MaryadaramannaMenu: () => MaryadaramannaMenu,
  MaryadaramannaTestimonials: () => MaryadaramannaTestimonials,
  MaryadaramannaWhy: () => MaryadaramannaWhy,
  MenuShowcase: () => MenuShowcase2,
  MichelinEditorialHero: () => MichelinEditorialHero2,
  ParallaxStoryHero: () => ParallaxStoryHero2,
  RefinedOneFooter: () => RefinedOneFooter,
  RefinedOneHeader: () => RefinedOneHeader,
  RefinedOneHero: () => RefinedOneHero,
  RefinedOneMenu: () => RefinedOneMenu,
  RefinedOneTestimonials: () => RefinedOneTestimonials,
  RefinedOneWhy: () => RefinedOneWhy,
  SaffronEmberFooter: () => SaffronEmberFooter2,
  SaffronEmberHeader: () => SaffronEmberHeader2,
  SaffronEmberHero: () => SaffronEmberHero2,
  SaffronEmberMenu: () => SaffronEmberMenu2,
  SaffronEmberTestimonials: () => SaffronEmberTestimonials2,
  SaffronEmberWhy: () => SaffronEmberWhy2,
  ScrollObjectStory: () => ScrollObjectStory2,
  SeadockFooter: () => SeadockFooter,
  SeadockHeader: () => SeadockHeader,
  SeadockHero: () => SeadockHero,
  SeadockMenu: () => SeadockMenu,
  SeadockTestimonials: () => SeadockTestimonials,
  SeadockWhy: () => SeadockWhy,
  StickyReserveBar: () => StickyReserveBar2,
  THEME_PRESETS: () => THEME_PRESETS,
  TastingMenuCourses: () => TastingMenuCourses2,
  TestimonialStrip: () => TestimonialStrip2,
  ThemeProvider: () => ThemeProvider,
  ThemedFooter: () => ThemedFooter,
  ThemedHeader: () => ThemedHeader,
  ThemedHero: () => ThemedHero,
  ThemedMenu: () => ThemedMenu,
  ThemedTestimonials: () => ThemedTestimonials,
  ThemedWhyUs: () => ThemedWhyUs,
  Tilt3dShowcase: () => Tilt3dShowcase,
  VisitConciergeStrip: () => VisitConciergeStrip2,
  withStyleProps: () => withStyleProps
});
module.exports = __toCommonJS(index_exports);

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

// src/shared/ThemeProvider.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function ThemeProvider({
  theme = "antera",
  rootStyles,
  tokens,
  as: Tag = "div",
  className,
  style,
  children
}) {
  const preset = THEME_PRESETS[theme] ?? THEME_PRESETS.antera;
  const overrides = rootStyles ?? tokens;
  const cssVars = {
    "--brand-bg": overrides?.bg ?? preset.bg,
    "--brand-surface": overrides?.surface ?? preset.surface,
    "--brand-primary": overrides?.primary ?? preset.primary,
    "--brand-accent": overrides?.accent ?? preset.accent,
    "--brand-text": overrides?.text ?? preset.text,
    "--brand-muted": overrides?.muted ?? preset.muted,
    "--font-heading": overrides?.fontHeading ?? preset.fontHeading,
    "--font-display": overrides?.fontHeading ?? preset.fontHeading,
    "--font-body": overrides?.fontBody ?? preset.fontBody,
    "--radius-card": overrides?.radiusCard ?? "16px",
    "--radius-button": overrides?.radiusButton ?? "9999px",
    "--section-container-max-width": overrides?.containerMaxWidth ?? "1200px"
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    Tag,
    {
      className,
      style: {
        ...cssVars,
        backgroundColor: "var(--brand-bg)",
        color: "var(--brand-text)",
        fontFamily: "var(--font-body)",
        ...style
      },
      children
    }
  );
}

// src/shared/withStyleProps.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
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
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Wrapped, { ...rest });
    }
    const styleVars = resolveStyleVars(rootStyles, cardStyles, styleOverrides);
    const mergedStyle = {
      ...styleVars,
      ...style,
      ...styles
    };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className, style: mergedStyle, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Wrapped, { ...rest }) });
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
var import_jsx_runtime4 = require("react/jsx-runtime");
function ParallaxGallerySection({
  label = "Our Space",
  title = "3D Perspective Gallery",
  items = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "acet-3d-grid", children: items.slice(0, 8).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "acet-3d-card", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "acet-card acet-3d-inner", children: [
        (item.image || item.src) && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { aspectRatio: "4 / 3", overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: item.image || item.src, alt: item.label || item.title || "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { padding: 14, fontSize: 13, fontWeight: 700, color: "var(--acet-text)" }, children: item.label || item.title })
      ] }) }, idx)) })
    ] })
  ] });
}

// src/components/acet-aurora-hero/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function AuroraHero({
  eyebrow = "Rooftop & Kitchen",
  headline = "Evenings lit by aurora & flavour.",
  subline = "From wood-fired pizzas and Asian wok classics to freshly brewed coffee under the stars.",
  ctaText = "Explore Menu",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "acet-aurora-layer", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "acet-container", style: { textAlign: "center", paddingTop: 64, paddingBottom: 64 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "acet-eyebrow", children: [
        "\u2726 ",
        eyebrow
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { className: "acet-h1", style: { maxWidth: 820, marginInline: "auto" }, children: headline }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "acet-sub", style: { marginInline: "auto", marginBottom: 30 }, children: subline }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/components/acet-bento-grid/index.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function BentoGridSection({
  label = "Featured Collection",
  title = "Explore our signature highlights",
  subtitle = "Asymmetric Bento Grid built for dishes, spaces, or features.",
  items = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "acet-h2", children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "acet-sub", children: subtitle }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "acet-bento", children: items.slice(0, 6).map((item, idx) => {
        const isWide = idx === 0 || idx === 3;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `acet-card ${isWide ? "acet-bento-wide" : ""}`, style: { display: "flex", flexDirection: "column" }, children: [
          item.image && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { height: isWide ? 240 : 190, overflow: "hidden", position: "relative" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("img", { src: item.image, alt: item.name || item.title || "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }),
            item.badge && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { position: "absolute", top: 12, left: 12, padding: "4px 10px", borderRadius: 999, background: "rgba(9,9,11,0.82)", color: "var(--acet-primary)", fontSize: 11, fontWeight: 700 }, children: item.badge })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { padding: 20 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { style: { margin: "0 0 6px", fontSize: "1.15rem", fontWeight: 700, color: "var(--acet-text)" }, children: item.name || item.title }),
            (item.desc || item.description) && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--acet-muted)" }, children: item.desc || item.description })
          ] })
        ] }, idx);
      }) })
    ] })
  ] });
}

// src/components/acet-glow-cards/index.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function GlowingCardsSection({
  label = "Why Choose Us",
  title = "Built with precision & care",
  cards = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "acet-glow-grid", children: cards.map((card, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "acet-card", style: { padding: 24 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { fontSize: 24, marginBottom: 12 }, children: card.icon || "\u2726" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { style: { margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 700, color: "var(--acet-text)" }, children: card.title }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--acet-muted)" }, children: card.desc || card.description })
      ] }, i)) })
    ] })
  ] });
}

// src/components/acet-lamp-hero/index.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function LampEffectHero({
  eyebrow = "Signature Experience",
  headline = "Dining under a warm spotlight.",
  subline = "Bold flavours, open-air rooftop seating, and handcrafted plates made fresh to order.",
  ctaText = "Order Now",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "acet-lamp-beam", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "acet-container acet-lamp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "acet-lamp-bar", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "acet-eyebrow", children: [
        "\u2726 ",
        eyebrow
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { className: "acet-h1", style: { maxWidth: 760 }, children: headline }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "acet-sub", style: { marginBottom: 28 }, children: subline }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/components/acet-moving-cards/index.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function InfiniteMovingCardsSection({
  label = "Guest Voices",
  title = "Loved by our community",
  items = []
}) {
  const list = items.length > 0 ? items : [
    { text: "Incredible ambience and unforgettable flavours.", author: "Aarav K.", role: "Regular Guest" },
    { text: "Fast direct ordering and warm hospitality every time.", author: "Meera S.", role: "Google Reviewer" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "acet-marquee", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "acet-marquee-track", children: [...list, ...list].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "acet-card acet-moving-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: { color: "var(--acet-primary)", marginBottom: 10, fontSize: 13 }, children: "\u2605\u2605\u2605\u2605\u2605" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { style: { margin: "0 0 14px", fontSize: 14, lineHeight: 1.6, color: "var(--acet-text)" }, children: [
          "\u201C",
          item.text || item.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--acet-primary)" }, children: item.author || "Guest" }),
        item.role && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { style: { fontSize: 11, color: "var(--acet-muted)" }, children: item.role })
      ] }, idx)) }) })
    ] })
  ] });
}

// src/components/acet-spotlight-hero/index.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
function SpotlightHero({
  eyebrow = "Spotlight Hero",
  headline = "Crafted for memorable dining moments.",
  subline = "Experience chef-curated flavours, warm hospitality, and effortless direct ordering.",
  ctaText = "Order Now",
  ctaUrl = "#menu",
  heroImage = ""
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "acet-grid-bg", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "acet-spotlight", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      "div",
      {
        className: "acet-container",
        style: { display: "grid", gridTemplateColumns: heroImage ? "1.1fr 0.9fr" : "1fr", gap: 40, alignItems: "center" },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "acet-eyebrow", children: [
              "\u2726 ",
              eyebrow
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { className: "acet-h1", children: headline }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "acet-sub", style: { marginBottom: 28 }, children: subline }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
              ctaText,
              " \u2192"
            ] })
          ] }),
          heroImage && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "acet-card", style: { aspectRatio: "4 / 3" }, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("img", { src: heroImage, alt: headline, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) })
        ]
      }
    )
  ] });
}

// src/components/magic-border-beam/index.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function BorderBeamSection({
  label = "Chef Showcase",
  title = "Crafted with zero shortcuts",
  subtitle = "Animated gradient border beam spotlighting your signature offer, chef promise, or flagship dish.",
  ctaText = "Order Direct",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "acet-container", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "acet-beam-box", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "acet-beam-inner", style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { maxWidth: 640 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "acet-eyebrow", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "acet-h2", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "acet-sub", children: subtitle })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] }) }) })
  ] });
}

// src/components/magic-number-ticker/index.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function NumberTickerSection({
  stats = [
    { value: "4.8\u2605", label: "Google Rating" },
    { value: "1,200+", label: "Happy Guests" },
    { value: "45+", label: "Signature Dishes" },
    { value: "30 Min", label: "Direct Delivery" }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "acet-container", style: { paddingTop: 48, paddingBottom: 48 }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "acet-ticker-grid", children: stats.map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "acet-card", style: { padding: 24, textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "acet-ticker-val", children: st.value }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { style: { marginTop: 8, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--acet-muted)" }, children: st.label })
    ] }, idx)) }) })
  ] });
}

// src/components/magic-shimmer-cta/index.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function ShimmerCtaSection({
  eyebrow = "Direct Ordering",
  title = "Ready for your next table?",
  subtitle = "Reserve a table or order directly from our kitchen with zero middleman markup.",
  ctaText = "Order Now",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "acet-spotlight", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "acet-container", style: { textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "acet-eyebrow", children: eyebrow }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "acet-h2", style: { marginInline: "auto", maxWidth: 680 }, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "acet-sub", style: { marginInline: "auto", marginBottom: 26 }, children: subtitle }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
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

// src/components/booking-form/index.tsx
var import_react2 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
function sanitizePhone(phone) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  return digits || "918686922038";
}
function BookingForm({
  type = "catering",
  brandName = "Restaurant",
  whatsappNumber = "8686922038",
  tagline = "Direct Reservations \xB7 Zero Commission",
  bannerImage = "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1200&auto=format&fit=crop",
  franchiseCities = ["Hyderabad", "Bangalore", "Chennai", "Vijayawada", "Visakhapatnam"]
}) {
  const [name, setName] = (0, import_react2.useState)("");
  const [phone, setPhone] = (0, import_react2.useState)("");
  const [guests, setGuests] = (0, import_react2.useState)("2");
  const [date, setDate] = (0, import_react2.useState)("");
  const [timeSlot, setTimeSlot] = (0, import_react2.useState)("Lunch (12:30 PM)");
  const [location, setLocation] = (0, import_react2.useState)("");
  const [franchiseLocation, setFranchiseLocation] = (0, import_react2.useState)(franchiseCities[0] || "Hyderabad");
  const [budget, setBudget] = (0, import_react2.useState)("\u20B910 Lakhs - \u20B925 Lakhs");
  const [submitting, setSubmitting] = (0, import_react2.useState)(false);
  const [success, setSuccess] = (0, import_react2.useState)(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formattedPhone = sanitizePhone(whatsappNumber);
    let templateName = "catering_request_owner";
    let parameters = [];
    if (type === "table") {
      templateName = "table_reservation_owner";
      parameters = [
        { type: "text", text: name },
        { type: "text", text: phone },
        { type: "text", text: guests },
        { type: "text", text: date },
        { type: "text", text: `${timeSlot} \u2022 ${brandName}` }
      ];
    } else if (type === "catering") {
      templateName = "catering_request_owner";
      parameters = [
        { type: "text", text: name },
        { type: "text", text: phone },
        { type: "text", text: guests },
        { type: "text", text: date },
        { type: "text", text: `${location} \u2022 ${brandName}` }
      ];
    } else {
      templateName = "franchise_enquiry_owner";
      parameters = [
        { type: "text", text: name },
        { type: "text", text: phone },
        { type: "text", text: `${franchiseLocation} \u2022 ${brandName}` },
        { type: "text", text: budget }
      ];
    }
    try {
      await fetch("https://agents.growby.net/v1/messages", {
        method: "POST",
        headers: {
          Authorization: "Bearer sz_live_da2e9091-68cb-40fd-bf68-1fbdd9e94e2d",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "917416754400",
          to: formattedPhone,
          type: "template",
          template: {
            name: templateName,
            components: [{ type: "body", parameters }],
            lang_code: "en"
          }
        })
      });
      setSuccess(true);
    } catch {
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };
  const title = type === "table" ? "Table Reservation" : type === "catering" ? "Catering Inquiry" : "Franchise Enquiry";
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
    "section",
    {
      style: {
        background: "var(--section-bg, var(--brand-bg, #fdfaf3))",
        color: "var(--brand-text, #1e1814)",
        padding: "3rem 1.5rem",
        fontFamily: "var(--font-body, system-ui, sans-serif)"
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
        "div",
        {
          style: {
            maxWidth: "1040px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            background: "var(--brand-surface, #ffffff)",
            border: "1px solid var(--card-border, rgba(128,128,128,0.22))",
            borderRadius: "var(--radius-card, 16px)",
            overflow: "hidden",
            boxShadow: "var(--card-shadow, 0 20px 50px rgba(0,0,0,0.12))"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
              "div",
              {
                style: {
                  position: "relative",
                  minHeight: "320px",
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  color: "#ffffff",
                  background: `linear-gradient(180deg, rgba(12,10,9,0.55), rgba(12,10,9,0.85)), url(${bannerImage}) center/cover`
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                    "span",
                    {
                      style: {
                        alignSelf: "flex-start",
                        padding: "4px 12px",
                        borderRadius: "999px",
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        background: "rgba(255,255,255,0.14)"
                      },
                      children: brandName
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                      "h2",
                      {
                        style: {
                          fontFamily: "var(--font-heading, Georgia, serif)",
                          fontSize: "2.2rem",
                          margin: "0 0 0.5rem"
                        },
                        children: title
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { style: { margin: 0, fontSize: "0.85rem", opacity: 0.85 }, children: tagline })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("form", { onSubmit: handleSubmit, style: { padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }, children: success ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: { padding: "2rem 0", textAlign: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { style: { margin: "0 0 0.5rem", color: "var(--brand-primary, #1c4b27)" }, children: "Request Received!" }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { style: { margin: 0, color: "var(--brand-muted, #6b5e54)" }, children: [
                "Thank you for contacting ",
                brandName,
                ". Our team will connect with you shortly."
              ] })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "input",
                {
                  required: true,
                  placeholder: "Full Name",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "input",
                {
                  required: true,
                  placeholder: "10-digit mobile number",
                  value: phone,
                  onChange: (e) => setPhone(e.target.value),
                  style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                }
              ),
              type !== "franchise" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                  "input",
                  {
                    type: "number",
                    min: "1",
                    placeholder: "Number of Guests",
                    value: guests,
                    onChange: (e) => setGuests(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                  "input",
                  {
                    type: "date",
                    required: true,
                    value: date,
                    onChange: (e) => setDate(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                ),
                type === "table" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
                  "select",
                  {
                    value: timeSlot,
                    onChange: (e) => setTimeSlot(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("option", { children: "Lunch (12:30 PM)" }),
                      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("option", { children: "Dinner (7:30 PM)" })
                    ]
                  }
                ) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                  "input",
                  {
                    required: true,
                    placeholder: "Event Location / City",
                    value: location,
                    onChange: (e) => setLocation(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                )
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                  "select",
                  {
                    value: franchiseLocation,
                    onChange: (e) => setFranchiseLocation(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" },
                    children: franchiseCities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("option", { value: c, children: c }, c))
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                  "input",
                  {
                    placeholder: "Investment Budget",
                    value: budget,
                    onChange: (e) => setBudget(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "button",
                {
                  type: "submit",
                  disabled: submitting,
                  style: {
                    padding: "0.85rem 1.5rem",
                    borderRadius: "var(--radius-button, 9999px)",
                    background: "var(--btn-bg, var(--brand-primary, #1c4b27))",
                    color: "var(--btn-text, #ffffff)",
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer"
                  },
                  children: submitting ? "Submitting..." : `Submit ${title}`
                }
              )
            ] }) })
          ]
        }
      )
    }
  );
}

// src/components/chefs-table-story/index.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function ChefsTableStory({
  eyebrow = "The Chef's Philosophy",
  heading,
  quote,
  chefName,
  story,
  imageUrl,
  ctaLabel = "Inquire for Private Dining",
  ctaUrl = "/book-table"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
        gap: "2.5rem",
        alignItems: "center"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "div",
            {
              style: {
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--brand-primary, #b45309)",
                marginBottom: "0.75rem"
              },
              children: eyebrow
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "h2",
            {
              style: {
                fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                margin: "0 0 1.25rem 0",
                color: "var(--section-heading-color, var(--brand-text, #1c1917))"
              },
              children: heading
            }
          ),
          story && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { style: { margin: "0 0 1.75rem 0", fontSize: "1rem", lineHeight: 1.7, color: "var(--brand-muted, #78716c)" }, children: story }),
          ctaLabel && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "a",
            {
              href: ctaUrl,
              style: {
                display: "inline-block",
                background: "var(--btn-bg, var(--brand-primary, #b45309))",
                color: "var(--btn-text, #ffffff)",
                padding: "0.85rem 1.75rem",
                borderRadius: "var(--radius-button, 9999px)",
                fontWeight: 600,
                fontSize: "0.88rem",
                textDecoration: "none"
              },
              children: ctaLabel
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: "1.5rem" }, children: [
          imageUrl && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "div",
            {
              style: {
                borderRadius: "var(--radius-card, 1rem)",
                overflow: "hidden",
                border: "1px solid var(--card-border, rgba(0,0,0,0.1))"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                "img",
                {
                  src: imageUrl,
                  alt: chefName || heading,
                  loading: "lazy",
                  style: {
                    width: "100%",
                    aspectRatio: "16 / 10",
                    objectFit: "cover",
                    display: "block"
                  }
                }
              )
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
            "blockquote",
            {
              style: {
                margin: 0,
                backgroundColor: "var(--brand-surface, #ffffff)",
                borderRadius: "var(--radius-card, 1rem)",
                padding: "2.25rem",
                border: "1px solid var(--card-border, rgba(0,0,0,0.1))"
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                  "p",
                  {
                    style: {
                      fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                      fontSize: "1.35rem",
                      fontStyle: "italic",
                      lineHeight: 1.55,
                      margin: "0 0 1.25rem 0",
                      color: "var(--brand-text, #1c1917)"
                    },
                    children: [
                      "\u201C",
                      quote,
                      "\u201D"
                    ]
                  }
                ),
                chefName && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("footer", { style: { fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--brand-primary, #b45309)" }, children: chefName })
              ]
            }
          )
        ] })
      ]
    }
  );
}

// src/components/cta-banner/index.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
function CtaBanner({
  title,
  subtitle,
  buttonLabel,
  buttonUrl = "/book-table"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
    "div",
    {
      style: {
        backgroundColor: "var(--section-bg, #b45309)",
        color: "var(--heading-color, #ffffff)",
        borderRadius: "var(--radius-card, 1rem)",
        padding: "2.5rem 2rem",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1.5rem"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            "h2",
            {
              style: {
                margin: "0 0 0.4rem 0",
                fontFamily: "var(--font-heading, Georgia, serif)",
                fontSize: "1.85rem"
              },
              children: title
            }
          ),
          subtitle && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { style: { margin: 0, opacity: 0.9 }, children: subtitle })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
          "a",
          {
            href: buttonUrl,
            style: {
              display: "inline-block",
              whiteSpace: "nowrap",
              backgroundColor: "var(--btn-bg, #ffffff)",
              color: "var(--btn-text, #b45309)",
              padding: "0.85rem 1.75rem",
              borderRadius: "var(--btn-radius, var(--radius-button, 9999px))",
              fontWeight: 700,
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(0, 0, 0, 0.15)"
            },
            children: buttonLabel
          }
        )
      ]
    }
  );
}

// src/components/editorial-bento-gallery/index.tsx
var import_react3 = require("react");
var import_jsx_runtime17 = require("react/jsx-runtime");
function EditorialBentoGallery({
  eyebrow = "Atmosphere & Craft",
  heading = "Inside the Kitchen & Dining Room",
  subtitle,
  photos = []
}) {
  const [lightbox, setLightbox] = (0, import_react3.useState)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { id: "gallery", style: { padding: "1rem 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { marginBottom: "2rem", maxWidth: "680px" }, children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        "div",
        {
          style: {
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--brand-primary, #b45309)",
            marginBottom: "0.5rem"
          },
          children: eyebrow
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        "h2",
        {
          style: {
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: "clamp(1.85rem, 3.5vw, 2.75rem)",
            margin: "0 0 0.5rem 0",
            color: "var(--section-heading-color, var(--brand-text, #1c1917))"
          },
          children: heading
        }
      ),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", lineHeight: 1.6 }, children: subtitle })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem"
        },
        children: photos.map((photo, idx) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          "div",
          {
            role: "button",
            tabIndex: 0,
            onClick: () => setLightbox(photo),
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightbox(photo);
              }
            },
            style: {
              position: "relative",
              padding: 0,
              border: "1px solid var(--card-border, rgba(128,128,128,0.16))",
              borderRadius: "16px",
              overflow: "hidden",
              cursor: "pointer",
              background: "#141210",
              aspectRatio: "4 / 3",
              textAlign: "left"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "img",
                {
                  src: photo.url,
                  alt: photo.caption || "Gallery photo",
                  loading: "lazy",
                  style: {
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.35s ease"
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
                "div",
                {
                  style: {
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(11,10,9,0.82) 0%, rgba(11,10,9,0.1) 55%, transparent 100%)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: "1rem",
                    color: "#faf6ee"
                  },
                  children: [
                    photo.tag && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#e5a93c", marginBottom: "0.2rem" }, children: photo.tag }),
                    photo.caption && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { fontSize: "0.92rem", fontWeight: 500 }, children: photo.caption })
                  ]
                }
              )
            ]
          },
          idx
        ))
      }
    ),
    lightbox && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        onClick: () => setLightbox(null),
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background: "rgba(11, 10, 9, 0.88)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.5rem"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          "div",
          {
            onClick: (e) => e.stopPropagation(),
            style: {
              maxWidth: "860px",
              width: "100%",
              background: "#141210",
              borderRadius: "1rem",
              overflow: "hidden",
              border: "1px solid rgba(229, 169, 60, 0.35)"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "img",
                {
                  src: lightbox.url,
                  alt: lightbox.caption || "Preview",
                  style: { width: "100%", maxHeight: "72vh", objectFit: "cover", display: "block" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#faf6ee" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: lightbox.caption || "" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setLightbox(null),
                    style: {
                      background: "rgba(255,255,255,0.12)",
                      color: "#faf6ee",
                      border: "none",
                      borderRadius: "9999px",
                      padding: "0.4rem 0.9rem",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                      fontWeight: 600
                    },
                    children: "Close"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}

// src/components/hero-coastal/index.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
function HeroCoastal({
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  ctaUrl = "#menu",
  imageUrl
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
    "div",
    {
      style: {
        maxWidth: "var(--section-container-max-width, 1200px)",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: imageUrl ? "repeat(auto-fit, minmax(280px, 1fr))" : "1fr",
        gap: "2.5rem",
        alignItems: "center",
        padding: "2.5rem 1.5rem 3.25rem"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "span",
            {
              style: {
                display: "inline-block",
                padding: "0.35rem 0.9rem",
                borderRadius: "var(--radius-button, 9999px)",
                backgroundColor: "color-mix(in srgb, var(--brand-accent, #f59e0b) 18%, transparent)",
                color: "var(--brand-primary, #b45309)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "1rem"
              },
              children: eyebrow
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "h1",
            {
              style: {
                fontFamily: "var(--font-heading, Georgia, serif)",
                fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
                lineHeight: 1.1,
                margin: "0 0 1rem 0",
                color: "var(--brand-text, #1c1917)"
              },
              children: headline
            }
          ),
          subheadline && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "p",
            {
              style: {
                fontSize: "1.125rem",
                lineHeight: 1.65,
                color: "var(--brand-muted, #78716c)",
                maxWidth: "620px",
                margin: "0 0 1.75rem 0"
              },
              children: subheadline
            }
          ),
          ctaLabel && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "a",
            {
              href: ctaUrl,
              style: {
                display: "inline-block",
                backgroundColor: "var(--brand-primary, #b45309)",
                color: "#ffffff",
                padding: "0.85rem 1.75rem",
                borderRadius: "var(--radius-button, 9999px)",
                fontWeight: 600,
                textDecoration: "none"
              },
              children: ctaLabel
            }
          )
        ] }),
        imageUrl && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          "div",
          {
            style: {
              borderRadius: "var(--radius-card, 1rem)",
              overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.12)"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "img",
              {
                src: imageUrl,
                alt: headline,
                style: { width: "100%", height: "380px", objectFit: "cover", display: "block" }
              }
            )
          }
        )
      ]
    }
  );
}

// src/components/kinetic-marquee-strip/index.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
function KineticMarqueeStrip({
  items = [
    "Open-Hearth Embers",
    "Line-Caught Coastal Harvest",
    "Single-Estate Saffron",
    "Zero Commission Direct Dining",
    "Sommelier Wine Pairings"
  ]
}) {
  const repeated = [...items, ...items];
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
    "div",
    {
      style: {
        overflow: "hidden",
        borderTop: "1px solid rgba(229, 169, 60, 0.2)",
        borderBottom: "1px solid rgba(229, 169, 60, 0.2)",
        background: "var(--section-bg, #12100e)",
        padding: "0.95rem 0"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("style", { children: `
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
      ` }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "kms-track", children: repeated.map((label, idx) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
          "span",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              gap: "2.25rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#faf6ee",
              whiteSpace: "nowrap"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: label }),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { style: { color: "var(--brand-primary, #e5a93c)" }, children: "\u2726" })
            ]
          },
          idx
        )) })
      ]
    }
  );
}

// src/components/menu-showcase/index.tsx
var import_react4 = require("react");
var import_jsx_runtime20 = require("react/jsx-runtime");
function MenuShowcase({
  heading,
  subtitle,
  items = [],
  gridMode = "grid"
}) {
  const layoutClass = gridMode === "flex" ? "platform-flex" : "platform-grid";
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))];
  const [activeCategory, setActiveCategory] = (0, import_react4.useState)("All");
  const [vegOnly, setVegOnly] = (0, import_react4.useState)(false);
  const filtered = items.filter((item) => {
    if (vegOnly && item.veg !== true) return false;
    if (activeCategory !== "All" && item.category !== activeCategory) return false;
    return true;
  });
  const hasVegItems = items.some((i) => typeof i.veg === "boolean");
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
      "div",
      {
        style: {
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "1.25rem",
          marginBottom: "2rem"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              "h2",
              {
                style: {
                  fontFamily: "var(--font-heading, Georgia, serif)",
                  fontSize: "2rem",
                  margin: "0 0 0.5rem 0",
                  color: "var(--brand-text, #1c1917)"
                },
                children: heading
              }
            ),
            subtitle && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", fontSize: "1rem", maxWidth: "620px" }, children: subtitle })
          ] }),
          (categories.length > 1 || hasVegItems) && /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }, children: [
            categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setActiveCategory(cat),
                style: {
                  padding: "0.45rem 0.95rem",
                  borderRadius: "9999px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "1px solid color-mix(in srgb, var(--brand-primary, #b45309) 35%, transparent)",
                  backgroundColor: activeCategory === cat ? "var(--brand-primary, #b45309)" : "transparent",
                  color: activeCategory === cat ? "#ffffff" : "var(--brand-text, #1c1917)"
                },
                children: cat
              },
              cat
            )),
            hasVegItems && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setVegOnly((v) => !v),
                style: {
                  padding: "0.45rem 0.95rem",
                  borderRadius: "9999px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "1px solid #2f7d47",
                  backgroundColor: vegOnly ? "#2f7d47" : "transparent",
                  color: vegOnly ? "#ffffff" : "#2f7d47"
                },
                children: "\u25CF Veg Only"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: layoutClass, children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
      "article",
      {
        style: {
          backgroundColor: "var(--brand-surface, #ffffff)",
          borderRadius: "var(--radius-card, 1rem)",
          padding: "1.35rem",
          border: "1px solid color-mix(in srgb, var(--brand-text, #1c1917) 10%, transparent)",
          flex: gridMode === "flex" ? "1 1 260px" : void 0,
          boxShadow: "0 8px 24px rgba(0,0,0,0.04)"
        },
        children: [
          item.image && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            "img",
            {
              src: item.image,
              alt: item.title,
              loading: "lazy",
              style: {
                width: "100%",
                aspectRatio: "16 / 10",
                objectFit: "cover",
                borderRadius: "0.75rem",
                marginBottom: "1rem",
                display: "block"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
              "h3",
              {
                style: {
                  margin: "0 0 0.5rem 0",
                  fontFamily: "var(--font-heading, Georgia, serif)",
                  fontSize: "1.2rem",
                  color: "var(--brand-text, #1c1917)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem"
                },
                children: [
                  typeof item.veg === "boolean" && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                    "span",
                    {
                      "aria-label": item.veg ? "Vegetarian" : "Non-vegetarian",
                      style: {
                        display: "inline-block",
                        width: "8px",
                        height: "8px",
                        borderRadius: "9999px",
                        backgroundColor: item.veg ? "#2f7d47" : "#9e2a2b",
                        flexShrink: 0
                      }
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: item.title })
                ]
              }
            ),
            item.price && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { fontWeight: 700, color: "var(--brand-primary, #b45309)", fontSize: "0.95rem", whiteSpace: "nowrap" }, children: item.price })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", lineHeight: 1.55, fontSize: "0.95rem" }, children: item.description })
        ]
      },
      idx
    )) })
  ] });
}

// src/components/michelin-editorial-hero/index.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
function MichelinEditorialHero({
  coordinates = "18.3382\xB0 N, 84.1225\xB0 E \xB7 COASTAL KITCHEN",
  hours = "TUE \u2013 SUN \xB7 18:30 \u2013 23:00",
  eyebrow = "2026 CULINARY SELECTION",
  headline,
  subline,
  heroImage,
  primaryCta = "Reserve a Table",
  primaryUrl = "/book-table",
  secondaryCta = "Explore Tasting Menu",
  secondaryUrl = "#tasting-menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
    "section",
    {
      style: {
        background: "var(--section-bg, linear-gradient(160deg, #0b0a09 0%, #1c1714 55%, #0f0d0b 100%))",
        color: "#f5efe6",
        padding: "2rem 1.5rem 3.5rem",
        position: "relative",
        overflow: "hidden"
      },
      children: [
        heroImage && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
            "img",
            {
              src: heroImage,
              alt: "",
              "aria-hidden": "true",
              style: {
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.32,
                pointerEvents: "none"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
            "div",
            {
              "aria-hidden": "true",
              style: {
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(11,10,9,0.78) 0%, rgba(11,10,9,0.62) 50%, rgba(11,10,9,0.92) 100%)",
                pointerEvents: "none"
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 2,
              maxWidth: "var(--section-container-max-width, 1200px)",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "2.75rem"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                "div",
                {
                  style: {
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    fontSize: "0.7rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(245, 239, 230, 0.65)",
                    borderBottom: "1px solid rgba(217, 180, 95, 0.2)",
                    paddingBottom: "1rem"
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: coordinates }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: hours })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: { maxWidth: "820px" }, children: [
                eyebrow && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                  "div",
                  {
                    style: {
                      display: "inline-block",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#d9b45f",
                      marginBottom: "1.25rem"
                    },
                    children: [
                      "\u2726 ",
                      eyebrow
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                  "h1",
                  {
                    style: {
                      fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
                      fontSize: "var(--section-heading-size, clamp(2.8rem, 6vw, 5rem))",
                      fontWeight: "var(--section-heading-weight, 500)",
                      lineHeight: 1.04,
                      letterSpacing: "-0.02em",
                      margin: "0 0 1.5rem 0",
                      color: "var(--section-heading-color, #faf6ee)"
                    },
                    children: headline
                  }
                ),
                subline && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                  "p",
                  {
                    style: {
                      fontSize: "var(--section-body-size, 1.125rem)",
                      lineHeight: "var(--section-line-height, 1.7)",
                      color: "var(--brand-muted, rgba(245, 239, 230, 0.74))",
                      maxWidth: "580px",
                      margin: "0 0 2.5rem 0"
                    },
                    children: subline
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }, children: [
                  primaryCta && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                    "a",
                    {
                      href: primaryUrl,
                      style: {
                        background: "var(--btn-bg, var(--brand-primary, #d9b45f))",
                        color: "var(--btn-text, #110e0b)",
                        padding: "0.95rem 2rem",
                        borderRadius: "var(--radius-button, 9999px)",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        textDecoration: "none"
                      },
                      children: primaryCta
                    }
                  ),
                  secondaryCta && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                    "a",
                    {
                      href: secondaryUrl,
                      style: {
                        color: "#f5efe6",
                        padding: "0.95rem 1.5rem",
                        borderRadius: "var(--radius-button, 9999px)",
                        border: "1px solid rgba(245, 239, 230, 0.28)",
                        fontSize: "0.85rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        textDecoration: "none"
                      },
                      children: [
                        secondaryCta,
                        " \u2192"
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}

// src/components/parallax-story-hero/index.tsx
var import_react5 = require("react");
var import_jsx_runtime22 = require("react/jsx-runtime");
function ParallaxStoryHero({
  eyebrow = "Multi-Layer Depth \xB7 Fire & Sea",
  headline = "Culinary Craft in Motion.",
  subline = "Scroll-driven depth, open-hearth textures, and coastal ingredients plated with modern precision.",
  backgroundImage = "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=85",
  floatingImage = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85",
  ctaLabel = "Explore 3D Menu",
  ctaUrl = "#menu-3d",
  secondaryLabel = "Reserve a Table",
  secondaryUrl = "/book-table"
}) {
  const sectionRef = (0, import_react5.useRef)(null);
  const [scrollOffset, setScrollOffset] = (0, import_react5.useState)(0);
  (0, import_react5.useEffect)(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
        setScrollOffset(progress);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
    "section",
    {
      ref: sectionRef,
      style: {
        position: "relative",
        overflow: "hidden",
        background: "var(--section-bg, #090807)",
        color: "#faf6ee",
        padding: "2.5rem 1.5rem 3.5rem"
      },
      children: [
        backgroundImage && /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
          "div",
          {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: "-12% 0",
              transform: `translate3d(0, ${(scrollOffset * 48).toFixed(1)}px, 0) scale(1.08)`,
              transition: "transform 0.08s linear",
              pointerEvents: "none"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                "img",
                {
                  src: backgroundImage,
                  alt: "",
                  style: { width: "100%", height: "100%", objectFit: "cover", opacity: 0.28 }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                "div",
                {
                  style: {
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(120deg, rgba(9,8,7,0.92) 0%, rgba(9,8,7,0.7) 52%, rgba(9,8,7,0.88) 100%)"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 2,
              maxWidth: "var(--section-container-max-width, 1200px)",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "2.5rem",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
                "div",
                {
                  style: {
                    transform: `translate3d(0, ${(scrollOffset * -16).toFixed(1)}px, 0)`,
                    transition: "transform 0.08s linear"
                  },
                  children: [
                    eyebrow && /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
                      "div",
                      {
                        style: {
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "var(--brand-primary, #e5a93c)",
                          marginBottom: "1rem"
                        },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: "\u2726" }),
                          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: eyebrow })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                      "h1",
                      {
                        style: {
                          fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
                          fontSize: "clamp(2.5rem, 5.2vw, 4.4rem)",
                          lineHeight: 1.04,
                          fontWeight: 500,
                          margin: "0 0 1.25rem 0",
                          color: "#faf6ee"
                        },
                        children: headline
                      }
                    ),
                    subline && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                      "p",
                      {
                        style: {
                          fontSize: "1.05rem",
                          lineHeight: 1.65,
                          color: "rgba(250, 246, 238, 0.78)",
                          maxWidth: "520px",
                          margin: "0 0 1.75rem 0"
                        },
                        children: subline
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.85rem" }, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                        "a",
                        {
                          href: ctaUrl,
                          style: {
                            display: "inline-block",
                            padding: "0.85rem 1.75rem",
                            borderRadius: "9999px",
                            background: "var(--btn-bg, #e5a93c)",
                            color: "var(--btn-text, #14100b)",
                            fontWeight: 700,
                            fontSize: "0.88rem",
                            textDecoration: "none"
                          },
                          children: ctaLabel
                        }
                      ),
                      secondaryLabel && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                        "a",
                        {
                          href: secondaryUrl,
                          style: {
                            display: "inline-block",
                            padding: "0.85rem 1.6rem",
                            borderRadius: "9999px",
                            border: "1px solid rgba(250, 246, 238, 0.28)",
                            color: "#faf6ee",
                            fontWeight: 600,
                            fontSize: "0.88rem",
                            textDecoration: "none"
                          },
                          children: secondaryLabel
                        }
                      )
                    ] })
                  ]
                }
              ),
              floatingImage && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                "div",
                {
                  style: {
                    transform: `translate3d(0, ${(scrollOffset * -36).toFixed(1)}px, 0)`,
                    transition: "transform 0.08s linear"
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
                    "div",
                    {
                      style: {
                        position: "relative",
                        borderRadius: "20px",
                        overflow: "hidden",
                        border: "1px solid rgba(229, 169, 60, 0.35)",
                        boxShadow: "0 32px 70px rgba(0, 0, 0, 0.55)"
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                          "img",
                          {
                            src: floatingImage,
                            alt: headline,
                            style: {
                              width: "100%",
                              aspectRatio: "4 / 3",
                              objectFit: "cover",
                              display: "block"
                            }
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                          "div",
                          {
                            style: {
                              position: "absolute",
                              bottom: "14px",
                              left: "14px",
                              padding: "6px 12px",
                              borderRadius: "9999px",
                              background: "rgba(9, 8, 7, 0.78)",
                              backdropFilter: "blur(8px)",
                              border: "1px solid rgba(229, 169, 60, 0.4)",
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "#e5a93c"
                            },
                            children: "Parallax Depth Layer"
                          }
                        )
                      ]
                    }
                  )
                }
              )
            ]
          }
        )
      ]
    }
  );
}

// src/components/scroll-object-story/index.tsx
var import_react6 = require("react");
var import_jsx_runtime23 = require("react/jsx-runtime");
function AnimatedStoryObject({ obj, index }) {
  const ref = (0, import_react6.useRef)(null);
  const [visible, setVisible] = (0, import_react6.useState)(false);
  (0, import_react6.useEffect)(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
    "div",
    {
      ref,
      style: {
        display: "grid",
        gridTemplateColumns: obj.image ? "110px 1fr" : "1fr",
        gap: "1.25rem",
        alignItems: "center",
        backgroundColor: "var(--brand-surface, #141210)",
        border: "1px solid var(--card-border, rgba(229, 169, 60, 0.22))",
        borderRadius: "var(--radius-card, 16px)",
        padding: "1.25rem",
        opacity: visible ? 1 : 0.2,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : `translate3d(${index % 2 === 0 ? "24px" : "-24px"}, 28px, 0) scale(0.95)`,
        transition: "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)"
      },
      children: [
        obj.image && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          "img",
          {
            src: obj.image,
            alt: obj.title,
            loading: "lazy",
            style: {
              width: "110px",
              height: "110px",
              objectFit: "cover",
              borderRadius: "12px",
              display: "block"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            "div",
            {
              style: {
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--brand-primary, #e5a93c)",
                marginBottom: "0.35rem"
              },
              children: obj.step
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            "h3",
            {
              style: {
                fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                fontSize: "1.3rem",
                margin: "0 0 0.35rem 0",
                color: "var(--section-heading-color, var(--brand-text, #faf6ee))"
              },
              children: obj.title
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { style: { margin: 0, fontSize: "0.92rem", lineHeight: 1.55, color: "var(--brand-muted, #b8afa3)" }, children: obj.description })
        ] })
      ]
    }
  );
}
function ScrollObjectStory({
  eyebrow = "Scroll-Driven Craft",
  heading = "From Ember to Table",
  intro = "Each element arrives in sequence \u2014 live-fire preparation, single-origin spice tempering, and coastal plating.",
  objects = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { id: "scroll-story", className: "sos-grid", children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("style", { children: `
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
      ` }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "sos-sticky", children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        "div",
        {
          style: {
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--brand-primary, #e5a93c)",
            marginBottom: "0.6rem"
          },
          children: eyebrow
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        "h2",
        {
          style: {
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: "clamp(2rem, 3.8vw, 2.9rem)",
            lineHeight: 1.1,
            margin: "0 0 1rem 0",
            color: "var(--section-heading-color, var(--brand-text, #faf6ee))"
          },
          children: heading
        }
      ),
      intro && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { style: { margin: 0, fontSize: "1rem", lineHeight: 1.65, color: "var(--brand-muted, #b8afa3)" }, children: intro })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: objects.map((obj, idx) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(AnimatedStoryObject, { obj, index: idx }, idx)) })
  ] });
}

// src/components/sticky-reserve-bar/index.tsx
var import_react7 = require("react");
var import_jsx_runtime24 = require("react/jsx-runtime");
function StickyReserveBar({
  brandName = "Saffron & Coast",
  statusText = "Open Tonight \xB7 18:30 \u2013 23:00",
  ctaLabel = "Reserve a Table",
  ctaUrl = "/book-table",
  phone
}) {
  const [visible, setVisible] = (0, import_react7.useState)(false);
  (0, import_react7.useEffect)(() => {
    let footerInView = false;
    const footers = document.querySelectorAll("footer");
    const footerEl = document.querySelector('[data-slot="footer"]') || (footers.length > 0 ? footers[footers.length - 1] : null);
    const updateVisibility = () => {
      setVisible(window.scrollY > 260 && !footerInView);
    };
    const observer = footerEl && typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(
      (entries) => {
        footerInView = entries.some((entry) => entry.isIntersecting);
        updateVisibility();
      },
      { threshold: 0.05 }
    ) : null;
    if (observer && footerEl) {
      observer.observe(footerEl);
    }
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      observer?.disconnect();
    };
  }, []);
  if (!visible) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
    "div",
    {
      style: {
        position: "fixed",
        bottom: "18px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 60,
        width: "min(92vw, 660px)",
        background: "rgba(17, 15, 13, 0.9)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(229, 169, 60, 0.35)",
        borderRadius: "9999px",
        padding: "0.55rem 0.65rem 0.55rem 1.25rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "0.75rem",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.35)",
        color: "#faf6ee"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { style: { minWidth: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { style: { fontSize: "0.85rem", fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: brandName }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { style: { fontSize: "0.7rem", color: "rgba(250, 246, 238, 0.7)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: statusText })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }, children: [
          phone && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            "a",
            {
              href: `tel:${phone}`,
              style: {
                padding: "0.55rem 0.95rem",
                borderRadius: "9999px",
                border: "1px solid rgba(250, 246, 238, 0.25)",
                color: "#faf6ee",
                fontSize: "0.78rem",
                fontWeight: 600,
                textDecoration: "none"
              },
              children: "Call"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            "a",
            {
              href: ctaUrl,
              style: {
                padding: "0.55rem 1.15rem",
                borderRadius: "9999px",
                backgroundColor: "var(--brand-primary, #e5a93c)",
                color: "#14100b",
                fontSize: "0.78rem",
                fontWeight: 700,
                textDecoration: "none",
                whiteSpace: "nowrap"
              },
              children: ctaLabel
            }
          )
        ] })
      ]
    }
  );
}

// src/components/tasting-menu-courses/index.tsx
var import_react8 = require("react");
var import_jsx_runtime25 = require("react/jsx-runtime");
function TastingMenuCourses({
  eyebrow = "Seasonal Chapters",
  heading,
  basePrice = "\u20B93,800 per guest",
  pairingPrice = "\u20B96,200 with Sommelier Pairing",
  courses = []
}) {
  const [withPairing, setWithPairing] = (0, import_react8.useState)(false);
  const [dietaryFilter, setDietaryFilter] = (0, import_react8.useState)("All");
  const dietaryOptions = ["All", ...Array.from(new Set(courses.map((c) => c.dietary).filter(Boolean)))];
  const visibleCourses = dietaryFilter === "All" ? courses : courses.filter((c) => c.dietary === dietaryFilter);
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { id: "tasting-menu", style: { padding: "1rem 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
      "div",
      {
        style: {
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "1.5rem",
          marginBottom: "2.25rem"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { children: [
            eyebrow && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              "div",
              {
                style: {
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--brand-primary, #b45309)",
                  marginBottom: "0.5rem"
                },
                children: eyebrow
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              "h2",
              {
                style: {
                  fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                  fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)",
                  margin: 0,
                  color: "var(--section-heading-color, var(--brand-text, #1c1917))"
                },
                children: heading
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
            "div",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.45rem",
                backgroundColor: "var(--brand-surface, #ffffff)",
                border: "1px solid var(--card-border, rgba(0,0,0,0.12))",
                borderRadius: "1.25rem",
                padding: "0.35rem"
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": !withPairing,
                    onClick: () => setWithPairing(false),
                    style: {
                      padding: "0.5rem 1rem",
                      borderRadius: "var(--radius-button, 9999px)",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      backgroundColor: !withPairing ? "var(--brand-primary, #b45309)" : "transparent",
                      color: !withPairing ? "#ffffff" : "var(--brand-text, #1c1917)"
                    },
                    children: [
                      "Experience \xB7 ",
                      basePrice
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": withPairing,
                    onClick: () => setWithPairing(true),
                    style: {
                      padding: "0.5rem 1rem",
                      borderRadius: "var(--radius-button, 9999px)",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      backgroundColor: withPairing ? "var(--brand-primary, #b45309)" : "transparent",
                      color: withPairing ? "#ffffff" : "var(--brand-text, #1c1917)"
                    },
                    children: [
                      "+ Wine Pairing \xB7 ",
                      pairingPrice
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    dietaryOptions.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }, children: dietaryOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      "button",
      {
        type: "button",
        onClick: () => setDietaryFilter(opt),
        style: {
          padding: "0.4rem 0.95rem",
          borderRadius: "9999px",
          fontSize: "0.75rem",
          fontWeight: 600,
          cursor: "pointer",
          border: "1px solid var(--card-border, rgba(180,123,43,0.35))",
          backgroundColor: dietaryFilter === opt ? "var(--brand-primary, #b45309)" : "transparent",
          color: dietaryFilter === opt ? "#ffffff" : "var(--brand-text, #1c1917)"
        },
        children: opt
      },
      opt
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "platform-grid", children: visibleCourses.map((course, idx) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
      "article",
      {
        style: {
          backgroundColor: "var(--brand-surface, #ffffff)",
          borderRadius: "var(--radius-card, 1rem)",
          padding: "1.75rem",
          border: "1px solid var(--card-border, rgba(0,0,0,0.1))",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "1rem"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { children: [
            course.image && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              "img",
              {
                src: course.image,
                alt: course.title,
                loading: "lazy",
                style: {
                  width: "100%",
                  aspectRatio: "16 / 10",
                  objectFit: "cover",
                  borderRadius: "0.65rem",
                  marginBottom: "1rem",
                  display: "block"
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { style: { fontFamily: "monospace", fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-primary, #b45309)" }, children: [
                "COURSE ",
                course.chapter
              ] }),
              course.dietary && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { style: { fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)" }, children: course.dietary })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              "h3",
              {
                style: {
                  fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                  fontSize: "1.3rem",
                  margin: "0 0 0.5rem 0",
                  color: "var(--section-heading-color, var(--brand-text, #1c1917))"
                },
                children: course.title
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { style: { margin: 0, fontSize: "0.92rem", lineHeight: 1.6, color: "var(--brand-muted, #78716c)" }, children: course.origin })
          ] }),
          withPairing && /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
            "div",
            {
              style: {
                paddingTop: "0.85rem",
                borderTop: "1px dashed var(--card-border, rgba(128,128,128,0.28))",
                fontSize: "0.8rem",
                color: "var(--brand-primary, #b45309)",
                fontWeight: 600
              },
              children: [
                "\u{1F377} Sommelier Pairing: ",
                course.pairing || "Curated Reserve Pour"
              ]
            }
          )
        ]
      },
      idx
    )) })
  ] });
}

// src/components/testimonial-strip/index.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
function TestimonialStrip({ heading, reviews = [] }) {
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      "h2",
      {
        style: {
          fontFamily: "var(--font-heading, Georgia, serif)",
          fontSize: "2rem",
          margin: "0 0 1.5rem 0",
          color: "var(--brand-text, #1c1917)"
        },
        children: heading
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "platform-grid", children: reviews.map((rev, idx) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
      "blockquote",
      {
        style: {
          margin: 0,
          backgroundColor: "var(--brand-surface, #ffffff)",
          borderRadius: "var(--radius-card, 1rem)",
          padding: "1.5rem",
          border: "1px solid color-mix(in srgb, var(--brand-text, #1c1917) 10%, transparent)"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { style: { margin: "0 0 1rem 0", fontStyle: "italic", lineHeight: 1.6, color: "var(--brand-text, #1c1917)" }, children: [
            '"',
            rev.quote,
            '"'
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("footer", { style: { fontSize: "0.875rem", fontWeight: 600, color: "var(--brand-primary, #b45309)" }, children: [
            rev.author,
            rev.role ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { style: { color: "var(--brand-muted, #78716c)", fontWeight: 400 }, children: [
              " \u2014 ",
              rev.role
            ] }) : null
          ] })
        ]
      },
      idx
    )) })
  ] });
}

// src/components/3d-tilt-showcase/index.tsx
var import_react9 = require("react");
var import_jsx_runtime27 = require("react/jsx-runtime");
function TiltCard({ item }) {
  const [tilt, setTilt] = (0, import_react9.useState)({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
    "article",
    {
      onMouseMove: (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setTilt({
          rx: (0.5 - py) * 14,
          ry: (px - 0.5) * 16,
          gx: px * 100,
          gy: py * 100,
          active: true
        });
      },
      onMouseLeave: () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false }),
      style: {
        position: "relative",
        borderRadius: "var(--radius-card, 18px)",
        backgroundColor: "var(--brand-surface, #141210)",
        border: "1px solid var(--card-border, rgba(229, 169, 60, 0.24))",
        padding: "1.25rem",
        transformStyle: "preserve-3d",
        transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${tilt.active ? 1.02 : 1})`,
        transition: tilt.active ? "transform 0.08s ease-out" : "transform 0.35s ease-out",
        boxShadow: tilt.active ? "0 26px 50px rgba(0, 0, 0, 0.45)" : "0 10px 26px rgba(0, 0, 0, 0.2)",
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
          "div",
          {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: tilt.active ? 0.22 : 0,
              transition: "opacity 0.25s ease",
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229, 169, 60, 0.85), transparent 55%)`
            }
          }
        ),
        item.image && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
          "div",
          {
            style: {
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "1rem",
              transform: "translateZ(24px)"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
              "img",
              {
                src: item.image,
                alt: item.title,
                loading: "lazy",
                style: { width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }
              }
            )
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { style: { transform: "translateZ(32px)" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.45rem" }, children: [
            item.tag && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
              "span",
              {
                style: {
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--brand-primary, #e5a93c)"
                },
                children: item.tag
              }
            ),
            item.price && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { style: { fontSize: "0.92rem", fontWeight: 700, color: "var(--brand-primary, #e5a93c)" }, children: item.price })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            "h3",
            {
              style: {
                fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
                fontSize: "1.35rem",
                margin: "0 0 0.45rem 0",
                color: "var(--section-heading-color, var(--brand-text, #faf6ee))"
              },
              children: item.title
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { style: { margin: 0, fontSize: "0.9rem", lineHeight: 1.55, color: "var(--brand-muted, #b8afa3)" }, children: item.description })
        ] })
      ]
    }
  );
}
function ThreeDTiltShowcase({
  eyebrow = "Interactive 3D Plates",
  heading = "Signature Tasting Plates",
  subtitle = "Hover or move across each plate for interactive 3D depth & specular lighting.",
  items = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { id: "menu-3d", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { style: { marginBottom: "2rem", maxWidth: "680px" }, children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "div",
        {
          style: {
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--brand-primary, #e5a93c)",
            marginBottom: "0.5rem"
          },
          children: eyebrow
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "h2",
        {
          style: {
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)",
            margin: "0 0 0.5rem 0",
            color: "var(--section-heading-color, var(--brand-text, #faf6ee))"
          },
          children: heading
        }
      ),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #b8afa3)", lineHeight: 1.6 }, children: subtitle })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(TiltCard, { item }, idx)) })
  ] });
}

// src/components/visit-concierge-strip/index.tsx
var import_jsx_runtime28 = require("react/jsx-runtime");
function VisitConciergeStrip({
  eyebrow = "Visit & Concierge",
  heading = "Plan Your Evening",
  address = "Beach Road, Visakhapatnam",
  hours = "Tue \u2013 Sun \xB7 18:30 \u2013 23:00",
  phone = "+91 891 275 4400",
  email,
  notes = "Valet parking available \xB7 Smart casual dining attire",
  directionsUrl = "https://maps.google.com",
  reserveUrl = "/book-table"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
    "div",
    {
      id: "visit",
      className: "vcs-root",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "1.75rem",
        backgroundColor: "var(--brand-surface, #ffffff)",
        border: "1px solid var(--card-border, rgba(128,128,128,0.16))",
        borderRadius: "var(--radius-card, 1rem)",
        padding: "2.25rem"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("style", { children: `
        .vcs-details {
          display: grid;
          gap: 1rem;
          align-content: center;
          border-left: 1px solid var(--card-border, rgba(128,128,128,0.16));
          padding-left: 1.5rem;
        }
        @media (max-width: 680px) {
          .vcs-details {
            border-left: none;
            padding-left: 0;
            border-top: 1px solid var(--card-border, rgba(128,128,128,0.16));
            padding-top: 1.5rem;
          }
        }
      ` }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            "div",
            {
              style: {
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--brand-primary, #b45309)",
                marginBottom: "0.5rem"
              },
              children: eyebrow
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            "h2",
            {
              style: {
                fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                margin: "0 0 1rem 0",
                color: "var(--section-heading-color, var(--brand-text, #1c1917))"
              },
              children: heading
            }
          ),
          notes && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { style: { margin: "0 0 1.5rem 0", color: "var(--brand-muted, #78716c)", lineHeight: 1.6, fontSize: "0.95rem" }, children: notes }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.75rem" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "a",
              {
                href: reserveUrl,
                style: {
                  display: "inline-block",
                  background: "var(--btn-bg, var(--brand-primary, #b45309))",
                  color: "var(--btn-text, #ffffff)",
                  padding: "0.8rem 1.5rem",
                  borderRadius: "var(--radius-button, 9999px)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  textDecoration: "none"
                },
                children: "Reserve a Table"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "a",
              {
                href: directionsUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                style: {
                  display: "inline-block",
                  border: "1px solid var(--card-border, rgba(128,128,128,0.3))",
                  color: "var(--brand-text, #1c1917)",
                  padding: "0.8rem 1.5rem",
                  borderRadius: "var(--radius-button, 9999px)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  textDecoration: "none"
                },
                children: "Get Directions \u2197"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "vcs-details", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Location" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { style: { fontSize: "1rem", fontWeight: 500, color: "var(--brand-text, #1c1917)" }, children: address })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Hours" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { style: { fontSize: "1rem", fontWeight: 500, color: "var(--brand-text, #1c1917)" }, children: hours })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Concierge" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.95rem" }, children: [
              phone && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { href: `tel:${phone}`, style: { color: "var(--brand-primary, #b45309)", fontWeight: 600, textDecoration: "none" }, children: phone }),
              email && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { href: `mailto:${email}`, style: { color: "var(--brand-text, #1c1917)", textDecoration: "none" }, children: email })
            ] })
          ] })
        ] })
      ]
    }
  );
}

// src/entries/sections.ts
var BookingForm2 = withStyleProps(BookingForm, "BookingForm");
var ChefsTableStory2 = withStyleProps(ChefsTableStory, "ChefsTableStory");
var CtaBanner2 = withStyleProps(CtaBanner, "CtaBanner");
var EditorialBentoGallery2 = withStyleProps(EditorialBentoGallery, "EditorialBentoGallery");
var HeroCoastal2 = withStyleProps(HeroCoastal, "HeroCoastal");
var KineticMarqueeStrip2 = withStyleProps(KineticMarqueeStrip, "KineticMarqueeStrip");
var MenuShowcase2 = withStyleProps(MenuShowcase, "MenuShowcase");
var MichelinEditorialHero2 = withStyleProps(MichelinEditorialHero, "MichelinEditorialHero");
var ParallaxStoryHero2 = withStyleProps(ParallaxStoryHero, "ParallaxStoryHero");
var ScrollObjectStory2 = withStyleProps(ScrollObjectStory, "ScrollObjectStory");
var StickyReserveBar2 = withStyleProps(StickyReserveBar, "StickyReserveBar");
var TastingMenuCourses2 = withStyleProps(TastingMenuCourses, "TastingMenuCourses");
var TestimonialStrip2 = withStyleProps(TestimonialStrip, "TestimonialStrip");
var Tilt3dShowcase = withStyleProps(ThreeDTiltShowcase, "Tilt3dShowcase");
var VisitConciergeStrip2 = withStyleProps(VisitConciergeStrip, "VisitConciergeStrip");

// src/shared/flagships/antera.tsx
var import_react10 = __toESM(require("react"), 1);
var import_jsx_runtime29 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("style", { children: AK_CSS });
}
function AnteraHeader(props) {
  const brandName = props.brandName || "AnTeRa Kitchen & Bar";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Why Direct", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("nav", { className: "ak-scope ak-nav", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-nav-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("a", { href: props.homeUrl || "#top", className: "ak-brand", children: [
        props.logoUrl && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("img", { src: props.logoUrl, alt: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "ak-brand-name", children: brandName })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-links", children: navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("a", { href: l.href || "#", children: l.label }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("a", { href: props.ctaUrl || "#menu", className: "ak-btn", children: [
        props.ctaText || "Order Direct",
        " \u2192"
      ] })
    ] })
  ] });
}
function AnteraHero(props) {
  const headline = String(props.headline || "Authentic Telugu\nCraft & Kitchen.");
  const lines = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "ak-scope ak-hero", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-hero-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-badge", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "ak-pulse" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: props.eyebrow || "Direct Kitchen Ordering" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h1", { className: "ak-hero-h", children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_react10.default.Fragment, { children: [
          i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("em", { children: line }) : line,
          i < lines.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("br", {})
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "ak-hero-sub", children: props.subline || "Freshly cooked regional classics delivered straight from our kitchen to your table." }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("a", { href: props.ctaUrl || "#menu", className: "ak-btn", children: [
          props.ctaText || "Explore Menu",
          " \u2192"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-hero-card", children: [
        props.heroImage ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("img", { src: props.heroImage, alt: props.cardName || "Signature Dish" }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { aspectRatio: "4/3", background: "linear-gradient(135deg, #2a1a0c, #5c3a1a)" } }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-hero-card-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-serif", style: { fontSize: "22px", fontWeight: 600, color: "#1c1208" }, children: props.cardName || "AnTeRa Signature Kitchen" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { fontSize: "13.5px", color: "#6c5b49", marginTop: "4px" }, children: props.cardTagline || "Zero platform markups \xB7 Freshly packed" })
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
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "ak-scope ak-sec-warm", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { style: { maxWidth: "640px", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-label", children: props.label || "Why Order Direct" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { className: "ak-title", children: props.title || "Skip the middleman." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { style: { fontSize: "15.5px", lineHeight: 1.65, color: "var(--body-color, #6c5b49)" }, children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { fontSize: "26px", marginBottom: "12px" }, children: item.icon || "\u2726" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h3", { className: "ak-serif", style: { fontSize: "22px", fontWeight: 600, margin: "0 0 8px", color: "var(--heading-color, #1c1208)" }, children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.6, margin: 0, color: "var(--body-color, #6c5b49)" }, children: item.description })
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
  const [activeCat, setActiveCat] = (0, import_react10.useState)("All");
  const visible = activeCat === "All" ? items : items.filter((i) => i.category === activeCat);
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "ak-scope ak-sec", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px", marginBottom: "36px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-label", children: props.label || "Signature Menu" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { className: "ak-title", style: { marginBottom: 0 }, children: props.title || "Kitchen Favorites" })
        ] }),
        categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-grid-3", children: visible.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
          "img",
          {
            src: item.image,
            alt: item.name,
            style: { width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "10px", marginBottom: "14px" },
            loading: "lazy"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", marginBottom: "6px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h3", { className: "ak-serif", style: { fontSize: "21px", fontWeight: 600, margin: 0, color: "var(--heading-color, #1c1208)" }, children: item.name }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { style: { fontWeight: 700, fontSize: "14px", color: "#b47b2b" }, children: item.price })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { style: { fontSize: "13.5px", lineHeight: 1.55, color: "var(--body-color, #6c5b49)", margin: 0 }, children: item.description })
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
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "ak-scope ak-sec-warm", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { style: { textAlign: "center", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-label", children: props.label || "Guest Reviews" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("h2", { className: "ak-title", children: [
          "What our guests ",
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("em", { children: "say." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-grid-3", children: list.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { fontSize: "14px", color: "#b47b2b", marginBottom: "10px" }, children: "\u2605".repeat(t.stars || 5) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.65, color: "var(--body-color, #1c1208)", margin: "0 0 16px" }, children: [
          "\u201C",
          t.text || t.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { fontSize: "13px", fontWeight: 700, color: "#1c1208" }, children: t.author || t.name }),
        t.role && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { fontSize: "12px", color: "#6c5b49" }, children: t.role })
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
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("footer", { className: "ak-scope ak-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "ak-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "ak-serif", style: { fontSize: "26px", color: "#fdfaf3", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(245, 239, 224, 0.72)", maxWidth: "340px" }, children: props.tagline || "Fresh food, zero commission, kitchen to doorstep." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#d6a456", fontWeight: 700, marginBottom: "12px" }, children: "Explore" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#d6a456", fontWeight: 700, marginBottom: "12px" }, children: "Contact" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { style: { maxWidth: "1200px", margin: "20px auto 0", fontSize: "12px", color: "rgba(245, 239, 224, 0.5)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.` }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/antera-header/index.tsx
var import_jsx_runtime30 = require("react/jsx-runtime");
function Component(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(AnteraHeader, { ...props });
}

// src/components/antera-hero/index.tsx
var import_jsx_runtime31 = require("react/jsx-runtime");
function Component2(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(AnteraHero, { ...props });
}

// src/components/antera-why/index.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
function Component3(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(AnteraWhy, { ...props });
}

// src/components/antera-menu/index.tsx
var import_jsx_runtime33 = require("react/jsx-runtime");
function Component4(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(AnteraMenu, { ...props });
}

// src/components/antera-testimonials/index.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
function Component5(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(AnteraTestimonials, { ...props });
}

// src/components/antera-footer/index.tsx
var import_jsx_runtime35 = require("react/jsx-runtime");
function Component6(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(AnteraFooter, { ...props });
}

// src/entries/themes/antera.ts
var AnteraHeader2 = withStyleProps(Component, "AnteraHeader");
var AnteraHero2 = withStyleProps(Component2, "AnteraHero");
var AnteraWhy2 = withStyleProps(Component3, "AnteraWhy");
var AnteraMenu2 = withStyleProps(Component4, "AnteraMenu");
var AnteraTestimonials2 = withStyleProps(Component5, "AnteraTestimonials");
var AnteraFooter2 = withStyleProps(Component6, "AnteraFooter");

// src/shared/flagships/saffronEmber.tsx
var import_react11 = __toESM(require("react"), 1);
var import_jsx_runtime36 = require("react/jsx-runtime");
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
function StyleTag2() {
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("style", { children: SE_CSS });
}
function SaffronEmberHeader(props) {
  const brandName = props.brandName || "Saffron & Ember";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Philosophy", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("header", { className: "se-scope se-nav", children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-nav-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("a", { href: props.homeUrl || "#top", className: "se-brand", children: [
        props.logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("img", { src: props.logoUrl, alt: brandName, style: { height: "38px", objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-mark", children: brandName.charAt(0) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-serif", style: { fontSize: "21px", fontWeight: 600 }, children: brandName }),
          props.brandSub && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { fontSize: "10.5px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c" }, children: props.brandSub })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-links", children: navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("a", { href: l.href || "#", children: l.label }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("a", { href: props.ctaUrl || "#menu", className: "se-btn-gold", children: [
        props.ctaText || "Order Direct",
        " \u2192"
      ] })
    ] })
  ] });
}
function SaffronEmberHero(props) {
  const [tilt, setTilt] = (0, import_react11.useState)({ x: 0, y: 0 });
  const headline = String(props.headline || "Fire, Smoke &\nSaffron Craft.");
  const lines = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(StyleTag2, {}),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-hero-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-eyebrow", children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "se-dot" }),
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: props.eyebrow || "Wood-Fired Hearth \xB7 Fine Dining" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h1", { className: "se-hero-h", children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_react11.default.Fragment, { children: [
              i === 1 ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("em", { children: line }) : line,
              i < lines.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("br", {})
            ] }, i)) }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "se-hero-sub", children: props.subline || "Slow-fermented doughs, live oak embers, and hand-ground spices served directly from our hearth." }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { style: { display: "flex", gap: "14px", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("a", { href: props.ctaUrl || "#menu", className: "se-btn-gold", children: [
                props.ctaText || "Explore the Menu",
                " \u2192"
              ] }),
              props.secondaryCtaText && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("a", { href: props.secondaryCtaUrl || "#why", className: "se-btn-ghost", children: props.secondaryCtaText })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-stats", children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-stat-val", children: props.stat1Value || "48hr" }),
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-stat-lbl", children: props.stat1Label || "Cold Fermentation" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-stat-val", children: props.stat2Value || "450\xB0C" }),
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-stat-lbl", children: props.stat2Label || "Live Oak Hearth" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-stat-val", children: props.stat3Value || "4.9\u2605" }),
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-stat-lbl", children: props.stat3Label || "Guest Rating" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            "div",
            {
              className: "se-frame",
              style: {
                transform: `perspective(1200px) rotateY(${(tilt.x * 0.55).toFixed(2)}deg) rotateX(${(-tilt.y * 0.55).toFixed(2)}deg)`,
                transition: "transform 0.2s ease-out"
              },
              children: props.heroImage ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("img", { src: props.heroImage, alt: props.eyebrow || "Saffron & Ember" }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { aspectRatio: "4/5", background: "radial-gradient(circle at 50% 40%, #3a2714, #0b0a09)" } })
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
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "se-scope se-sec", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { style: { maxWidth: "640px", marginBottom: "44px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-eyebrow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "se-dot" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: props.label || "Our Philosophy" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { className: "se-title", children: props.title || "Crafted over live fire." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { style: { fontSize: "15.5px", lineHeight: 1.65, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { fontSize: "12px", fontWeight: 700, letterSpacing: "0.2em", color: "#e5a93c", marginBottom: "12px" }, children: item.icon || `0${idx + 1}` }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h3", { className: "se-serif", style: { fontSize: "23px", fontWeight: 600, margin: "0 0 8px", color: "var(--heading-color, #f8f4ec)" }, children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, margin: 0, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: item.description })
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
  const [cat, setCat] = (0, import_react11.useState)("All");
  const filtered = cat === "All" ? items : items.filter((i) => i.category === cat);
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "se-scope se-sec-alt", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-eyebrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "se-dot" }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: props.label || "Tasting & Hearth Menu" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { className: "se-title", style: { marginBottom: 0 }, children: props.title || "From the Live Hearth" })
        ] }),
        categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-grid-3", children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
          "img",
          {
            src: item.image,
            alt: item.name,
            style: { width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "12px", marginBottom: "14px" },
            loading: "lazy"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", marginBottom: "8px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h3", { className: "se-serif", style: { fontSize: "22px", fontWeight: 600, margin: 0, color: "var(--heading-color, #f8f4ec)" }, children: item.name }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { style: { color: "#e5a93c", fontWeight: 700, fontSize: "14px" }, children: item.price })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { style: { fontSize: "13.5px", lineHeight: 1.6, margin: 0, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: item.description })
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
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "se-scope se-sec", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { style: { textAlign: "center", marginBottom: "44px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-eyebrow", style: { justifyContent: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "se-dot" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: props.label || "Guest Impressions" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { className: "se-title", children: "Voices around the hearth." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-grid-3", children: list.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { fontSize: "14px", color: "#e5a93c", marginBottom: "12px" }, children: "\u2605".repeat(t.stars || 5) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.65, margin: "0 0 16px", color: "var(--body-color, #f8f4ec)" }, children: [
          "\u201C",
          t.text || t.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { fontSize: "13px", fontWeight: 700, color: "#e5a93c" }, children: t.author || t.name }),
        t.role && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { fontSize: "12px", color: "rgba(248,244,236,0.56)" }, children: t.role })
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
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("footer", { className: "se-scope se-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "se-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "se-serif", style: { fontSize: "26px", color: "#f8f4ec", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(248,244,236,0.68)", maxWidth: "340px" }, children: props.tagline || "Wood-fired culinary craft & artisanal Indian dining." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c", fontWeight: 700, marginBottom: "12px" }, children: "Navigate" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c", fontWeight: 700, marginBottom: "12px" }, children: "Reservations" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { style: { maxWidth: "1220px", margin: "20px auto 0", fontSize: "12px", color: "rgba(248,244,236,0.48)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.` }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/saffron-ember-header/index.tsx
var import_jsx_runtime37 = require("react/jsx-runtime");
function Component7(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(SaffronEmberHeader, { ...props });
}

// src/components/saffron-ember-hero/index.tsx
var import_jsx_runtime38 = require("react/jsx-runtime");
function Component8(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(SaffronEmberHero, { ...props });
}

// src/components/saffron-ember-why/index.tsx
var import_jsx_runtime39 = require("react/jsx-runtime");
function Component9(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(SaffronEmberWhy, { ...props });
}

// src/components/saffron-ember-menu/index.tsx
var import_jsx_runtime40 = require("react/jsx-runtime");
function Component10(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(SaffronEmberMenu, { ...props });
}

// src/components/saffron-ember-testimonials/index.tsx
var import_jsx_runtime41 = require("react/jsx-runtime");
function Component11(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(SaffronEmberTestimonials, { ...props });
}

// src/components/saffron-ember-footer/index.tsx
var import_jsx_runtime42 = require("react/jsx-runtime");
function Component12(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(SaffronEmberFooter, { ...props });
}

// src/entries/themes/saffron-ember.ts
var SaffronEmberHeader2 = withStyleProps(Component7, "SaffronEmberHeader");
var SaffronEmberHero2 = withStyleProps(Component8, "SaffronEmberHero");
var SaffronEmberWhy2 = withStyleProps(Component9, "SaffronEmberWhy");
var SaffronEmberMenu2 = withStyleProps(Component10, "SaffronEmberMenu");
var SaffronEmberTestimonials2 = withStyleProps(Component11, "SaffronEmberTestimonials");
var SaffronEmberFooter2 = withStyleProps(Component12, "SaffronEmberFooter");

// src/shared/flagships/kalingapatnam.tsx
var import_react12 = require("react");
var import_jsx_runtime43 = require("react/jsx-runtime");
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
function StyleTag3() {
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("style", { children: KP_CSS });
}
function KalingapatnamHeader(props) {
  const [menuOpen, setMenuOpen] = (0, import_react12.useState)(false);
  const brandName = props.brandName || "New Kalingapatnam";
  const brandSub = props.brandSub || "Manikonda \xB7 Hyderabad";
  const since = props.since || "Est. 2025";
  const navLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#why" },
    { label: "Signatures", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("header", { className: "kp-scope kp-hd", children: [
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-hd-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "kp-hd-where", children: brandSub }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("a", { href: "#top", className: "kp-hd-logo", children: [
        props.logoUrl && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("img", { src: props.logoUrl, alt: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "kp-hd-brand", children: brandName })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-hd-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "kp-hd-since", children: since }),
        props.ctaText && /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-gold", children: [
          props.ctaText,
          " \u2192"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("nav", { className: "kp-hd-nav", "aria-label": "Main", children: navLinks.map((link, i) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("a", { href: link.href || "#", children: link.label }, i)) }),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("nav", { className: `kp-hd-mobile-drawer ${menuOpen ? "is-open" : ""}`, "aria-label": "Mobile navigation", children: navLinks.map((link, i) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("a", { href: link.href || "#", onClick: () => setMenuOpen(false), children: link.label }, i)) })
  ] });
}
function KalingapatnamHero(props) {
  const headline = String(props.headline || "Honest food,\ncrafted with care.");
  const parts = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("section", { className: "kp-scope kp-hero", children: [
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(StyleTag3, {}),
    props.heroImage && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { className: "kp-hero-bg", children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("img", { src: props.heroImage, alt: "", "aria-hidden": "true" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { className: "kp-gilt-frame", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-hero-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-eyebrow", children: props.eyebrow || "New Kalingapatnam \xB7 Heritage Kitchen" }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("h1", { className: "kp-hero-h", children: [
        parts[0],
        parts[1] && /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("em", { children: parts[1] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-hero-sub", children: props.subline || "Freshly prepared dum biryani, coastal spices, and warm family dining." }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-gold", children: [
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
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("section", { className: "kp-scope kp-sec-alt", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-sec-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-eyebrow", children: props.label || "Our Story \xB7 \u0C2E\u0C3E \u0C15\u0C25" }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("h2", { className: "kp-sec-title", children: props.title || "From our kitchen to your table." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-sec-body", children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { className: "kp-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("article", { className: "kp-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { style: { fontSize: "12px", fontWeight: 700, letterSpacing: "0.16em", color: "#c89d54", marginBottom: "10px" }, children: item.icon || `0${idx + 1}` }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("h3", { className: "kp-dish-title", children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-dish-desc", style: { marginBottom: 0 }, children: item.description })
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
  const [filter, setFilter] = (0, import_react12.useState)("all");
  const filtered = filter === "veg" ? items.filter((i) => i.veg === true) : items;
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("section", { className: "kp-scope kp-sec", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-sec-head", style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-eyebrow", children: props.label || "Signatures \xB7 \u0C2E\u0C3E \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C2F\u0C47\u0C15\u0C24\u0C32\u0C41" }),
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("h2", { className: "kp-sec-title", children: props.title || "Plates to begin with." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { style: { display: "flex", gap: "8px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { className: "kp-grid-4", children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("article", { className: "kp-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("img", { src: item.image, alt: item.name, className: "kp-dish-img", loading: "lazy" }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("h3", { className: "kp-dish-title", children: item.name }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-dish-desc", children: item.description }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-dish-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("i", { className: `kp-dot ${item.veg ? "" : "nv"}` }),
            item.badge || (item.veg ? "Veg" : "Signature")
          ] }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: item.price })
        ] })
      ] }, idx)) }),
      props.ctaText && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { style: { marginTop: "36px", textAlign: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-wine", children: [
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
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("section", { className: "kp-scope kp-sec-alt", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-wrap", children: [
      featured && /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("figure", { className: "kp-quote-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-eyebrow", children: props.label || "From Our Guests \xB7 \u0C05\u0C24\u0C3F\u0C25\u0C41\u0C32 \u0C2E\u0C3E\u0C1F" }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("blockquote", { children: [
          "\u201C",
          featured.quote || featured.text,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("figcaption", { style: { fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b564a" }, children: featured.name || featured.author })
      ] }),
      rest.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { className: "kp-grid-3", children: rest.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("figure", { className: "kp-card", style: { margin: 0 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.6, margin: "0 0 12px", color: "var(--body-color, #1f1410)" }, children: [
          "\u201C",
          item.quote || item.text,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("figcaption", { style: { fontSize: "12px", fontWeight: 700, color: "#4a0e14" }, children: item.name || item.author })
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
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("footer", { className: "kp-scope kp-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "kp-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { className: "kp-serif", style: { fontSize: "26px", color: "#fbf7ee", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(243, 236, 220, 0.78)", maxWidth: "340px" }, children: props.tagline || "Multi-cuisine dining rooted in coastal Andhra & Hyderabadi hospitality." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-ftr-h", children: "Explore" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "kp-ftr-h", children: "Visit" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { style: { maxWidth: "1180px", margin: "20px auto 0", fontSize: "12px", color: "rgba(243, 236, 220, 0.55)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.` }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/kalingapatnam-header/index.tsx
var import_jsx_runtime44 = require("react/jsx-runtime");
function Component13(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(KalingapatnamHeader, { ...props });
}

// src/components/kalingapatnam-hero/index.tsx
var import_jsx_runtime45 = require("react/jsx-runtime");
function Component14(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(KalingapatnamHero, { ...props });
}

// src/components/kalingapatnam-why/index.tsx
var import_jsx_runtime46 = require("react/jsx-runtime");
function Component15(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(KalingapatnamWhy, { ...props });
}

// src/components/kalingapatnam-menu/index.tsx
var import_jsx_runtime47 = require("react/jsx-runtime");
function Component16(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(KalingapatnamMenu, { ...props });
}

// src/components/kalingapatnam-testimonials/index.tsx
var import_jsx_runtime48 = require("react/jsx-runtime");
function Component17(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(KalingapatnamTestimonials, { ...props });
}

// src/components/kalingapatnam-footer/index.tsx
var import_jsx_runtime49 = require("react/jsx-runtime");
function Component18(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(KalingapatnamFooter, { ...props });
}

// src/entries/themes/kalingapatnam.ts
var KalingapatnamHeader2 = withStyleProps(Component13, "KalingapatnamHeader");
var KalingapatnamHero2 = withStyleProps(Component14, "KalingapatnamHero");
var KalingapatnamWhy2 = withStyleProps(Component15, "KalingapatnamWhy");
var KalingapatnamMenu2 = withStyleProps(Component16, "KalingapatnamMenu");
var KalingapatnamTestimonials2 = withStyleProps(Component17, "KalingapatnamTestimonials");
var KalingapatnamFooter2 = withStyleProps(Component18, "KalingapatnamFooter");

// src/components/le-tosoro-header/index.tsx
var import_jsx_runtime50 = require("react/jsx-runtime");
function Component19(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(ThemedHeader, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-hero/index.tsx
var import_jsx_runtime51 = require("react/jsx-runtime");
function Component20(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(ThemedHero, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-why/index.tsx
var import_jsx_runtime52 = require("react/jsx-runtime");
function Component21(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(ThemedWhyUs, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-menu/index.tsx
var import_jsx_runtime53 = require("react/jsx-runtime");
function Component22(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(ThemedMenu, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-testimonials/index.tsx
var import_jsx_runtime54 = require("react/jsx-runtime");
function Component23(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(ThemedTestimonials, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-footer/index.tsx
var import_jsx_runtime55 = require("react/jsx-runtime");
function Component24(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(ThemedFooter, { themeKey: "le-tosoro", ...props });
}

// src/entries/themes/le-tosoro.ts
var LeTosoroHeader = withStyleProps(Component19, "LeTosoroHeader");
var LeTosoroHero = withStyleProps(Component20, "LeTosoroHero");
var LeTosoroWhy = withStyleProps(Component21, "LeTosoroWhy");
var LeTosoroMenu = withStyleProps(Component22, "LeTosoroMenu");
var LeTosoroTestimonials = withStyleProps(Component23, "LeTosoroTestimonials");
var LeTosoroFooter = withStyleProps(Component24, "LeTosoroFooter");

// src/components/seadock-header/index.tsx
var import_jsx_runtime56 = require("react/jsx-runtime");
function Component25(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(ThemedHeader, { themeKey: "seadock", ...props });
}

// src/components/seadock-hero/index.tsx
var import_jsx_runtime57 = require("react/jsx-runtime");
function Component26(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(ThemedHero, { themeKey: "seadock", ...props });
}

// src/components/seadock-why/index.tsx
var import_jsx_runtime58 = require("react/jsx-runtime");
function Component27(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(ThemedWhyUs, { themeKey: "seadock", ...props });
}

// src/components/seadock-menu/index.tsx
var import_jsx_runtime59 = require("react/jsx-runtime");
function Component28(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(ThemedMenu, { themeKey: "seadock", ...props });
}

// src/components/seadock-testimonials/index.tsx
var import_jsx_runtime60 = require("react/jsx-runtime");
function Component29(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(ThemedTestimonials, { themeKey: "seadock", ...props });
}

// src/components/seadock-footer/index.tsx
var import_jsx_runtime61 = require("react/jsx-runtime");
function Component30(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(ThemedFooter, { themeKey: "seadock", ...props });
}

// src/entries/themes/seadock.ts
var SeadockHeader = withStyleProps(Component25, "SeadockHeader");
var SeadockHero = withStyleProps(Component26, "SeadockHero");
var SeadockWhy = withStyleProps(Component27, "SeadockWhy");
var SeadockMenu = withStyleProps(Component28, "SeadockMenu");
var SeadockTestimonials = withStyleProps(Component29, "SeadockTestimonials");
var SeadockFooter = withStyleProps(Component30, "SeadockFooter");

// src/components/maryadaramanna-header/index.tsx
var import_jsx_runtime62 = require("react/jsx-runtime");
function Component31(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(ThemedHeader, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-hero/index.tsx
var import_jsx_runtime63 = require("react/jsx-runtime");
function Component32(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(ThemedHero, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-why/index.tsx
var import_jsx_runtime64 = require("react/jsx-runtime");
function Component33(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(ThemedWhyUs, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-menu/index.tsx
var import_jsx_runtime65 = require("react/jsx-runtime");
function Component34(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(ThemedMenu, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-testimonials/index.tsx
var import_jsx_runtime66 = require("react/jsx-runtime");
function Component35(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(ThemedTestimonials, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-footer/index.tsx
var import_jsx_runtime67 = require("react/jsx-runtime");
function Component36(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(ThemedFooter, { themeKey: "maryadaramanna", ...props });
}

// src/entries/themes/maryadaramanna.ts
var MaryadaramannaHeader = withStyleProps(Component31, "MaryadaramannaHeader");
var MaryadaramannaHero = withStyleProps(Component32, "MaryadaramannaHero");
var MaryadaramannaWhy = withStyleProps(Component33, "MaryadaramannaWhy");
var MaryadaramannaMenu = withStyleProps(Component34, "MaryadaramannaMenu");
var MaryadaramannaTestimonials = withStyleProps(Component35, "MaryadaramannaTestimonials");
var MaryadaramannaFooter = withStyleProps(Component36, "MaryadaramannaFooter");

// src/components/refined-one-header/index.tsx
var import_jsx_runtime68 = require("react/jsx-runtime");
function Component37(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(ThemedHeader, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-hero/index.tsx
var import_jsx_runtime69 = require("react/jsx-runtime");
function Component38(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(ThemedHero, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-why/index.tsx
var import_jsx_runtime70 = require("react/jsx-runtime");
function Component39(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(ThemedWhyUs, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-menu/index.tsx
var import_jsx_runtime71 = require("react/jsx-runtime");
function Component40(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(ThemedMenu, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-testimonials/index.tsx
var import_jsx_runtime72 = require("react/jsx-runtime");
function Component41(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(ThemedTestimonials, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-footer/index.tsx
var import_jsx_runtime73 = require("react/jsx-runtime");
function Component42(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(ThemedFooter, { themeKey: "refined-one", ...props });
}

// src/entries/themes/refined-one.ts
var RefinedOneHeader = withStyleProps(Component37, "RefinedOneHeader");
var RefinedOneHero = withStyleProps(Component38, "RefinedOneHero");
var RefinedOneWhy = withStyleProps(Component39, "RefinedOneWhy");
var RefinedOneMenu = withStyleProps(Component40, "RefinedOneMenu");
var RefinedOneTestimonials = withStyleProps(Component41, "RefinedOneTestimonials");
var RefinedOneFooter = withStyleProps(Component42, "RefinedOneFooter");
//# sourceMappingURL=index.cjs.map
