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

// src/entries/sections.ts
var sections_exports = {};
__export(sections_exports, {
  BookingForm: () => BookingForm2,
  ChefsTableStory: () => ChefsTableStory2,
  CtaBanner: () => CtaBanner2,
  EditorialBentoGallery: () => EditorialBentoGallery2,
  HeroCoastal: () => HeroCoastal2,
  KineticMarqueeStrip: () => KineticMarqueeStrip2,
  MenuShowcase: () => MenuShowcase2,
  MichelinEditorialHero: () => MichelinEditorialHero2,
  ParallaxStoryHero: () => ParallaxStoryHero2,
  ScrollObjectStory: () => ScrollObjectStory2,
  StickyReserveBar: () => StickyReserveBar2,
  TastingMenuCourses: () => TastingMenuCourses2,
  TestimonialStrip: () => TestimonialStrip2,
  Tilt3dShowcase: () => Tilt3dShowcase,
  VisitConciergeStrip: () => VisitConciergeStrip2
});
module.exports = __toCommonJS(sections_exports);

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

// src/components/booking-form/index.tsx
var import_react = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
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
  const [name, setName] = (0, import_react.useState)("");
  const [phone, setPhone] = (0, import_react.useState)("");
  const [guests, setGuests] = (0, import_react.useState)("2");
  const [date, setDate] = (0, import_react.useState)("");
  const [timeSlot, setTimeSlot] = (0, import_react.useState)("Lunch (12:30 PM)");
  const [location, setLocation] = (0, import_react.useState)("");
  const [franchiseLocation, setFranchiseLocation] = (0, import_react.useState)(franchiseCities[0] || "Hyderabad");
  const [budget, setBudget] = (0, import_react.useState)("\u20B910 Lakhs - \u20B925 Lakhs");
  const [submitting, setSubmitting] = (0, import_react.useState)(false);
  const [success, setSuccess] = (0, import_react.useState)(false);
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "section",
    {
      style: {
        background: "var(--section-bg, var(--brand-bg, #fdfaf3))",
        color: "var(--brand-text, #1e1814)",
        padding: "3rem 1.5rem",
        fontFamily: "var(--font-body, system-ui, sans-serif)"
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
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
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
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
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { margin: 0, fontSize: "0.85rem", opacity: 0.85 }, children: tagline })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("form", { onSubmit: handleSubmit, style: { padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }, children: success ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { padding: "2rem 0", textAlign: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { style: { margin: "0 0 0.5rem", color: "var(--brand-primary, #1c4b27)" }, children: "Request Received!" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: { margin: 0, color: "var(--brand-muted, #6b5e54)" }, children: [
                "Thank you for contacting ",
                brandName,
                ". Our team will connect with you shortly."
              ] })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "input",
                {
                  required: true,
                  placeholder: "Full Name",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "input",
                {
                  required: true,
                  placeholder: "10-digit mobile number",
                  value: phone,
                  onChange: (e) => setPhone(e.target.value),
                  style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                }
              ),
              type !== "franchise" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "date",
                    required: true,
                    value: date,
                    onChange: (e) => setDate(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                ),
                type === "table" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "select",
                  {
                    value: timeSlot,
                    onChange: (e) => setTimeSlot(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { children: "Lunch (12:30 PM)" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { children: "Dinner (7:30 PM)" })
                    ]
                  }
                ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    required: true,
                    placeholder: "Event Location / City",
                    value: location,
                    onChange: (e) => setLocation(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                )
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "select",
                  {
                    value: franchiseLocation,
                    onChange: (e) => setFranchiseLocation(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" },
                    children: franchiseCities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: c, children: c }, c))
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    placeholder: "Investment Budget",
                    value: budget,
                    onChange: (e) => setBudget(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
var import_jsx_runtime3 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
        gap: "2.5rem",
        alignItems: "center"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
          story && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { style: { margin: "0 0 1.75rem 0", fontSize: "1rem", lineHeight: 1.7, color: "var(--brand-muted, #78716c)" }, children: story }),
          ctaLabel && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: "1.5rem" }, children: [
          imageUrl && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "div",
            {
              style: {
                borderRadius: "var(--radius-card, 1rem)",
                overflow: "hidden",
                border: "1px solid var(--card-border, rgba(0,0,0,0.1))"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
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
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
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
                chefName && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("footer", { style: { fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--brand-primary, #b45309)" }, children: chefName })
              ]
            }
          )
        ] })
      ]
    }
  );
}

// src/components/cta-banner/index.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function CtaBanner({
  title,
  subtitle,
  buttonLabel,
  buttonUrl = "/book-table"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
          subtitle && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: { margin: 0, opacity: 0.9 }, children: subtitle })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
var import_react2 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
function EditorialBentoGallery({
  eyebrow = "Atmosphere & Craft",
  heading = "Inside the Kitchen & Dining Room",
  subtitle,
  photos = []
}) {
  const [lightbox, setLightbox] = (0, import_react2.useState)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { id: "gallery", style: { padding: "1rem 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { marginBottom: "2rem", maxWidth: "680px" }, children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", lineHeight: 1.6 }, children: subtitle })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem"
        },
        children: photos.map((photo, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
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
                    photo.tag && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#e5a93c", marginBottom: "0.2rem" }, children: photo.tag }),
                    photo.caption && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: "0.92rem", fontWeight: 500 }, children: photo.caption })
                  ]
                }
              )
            ]
          },
          idx
        ))
      }
    ),
    lightbox && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
        children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "img",
                {
                  src: lightbox.url,
                  alt: lightbox.caption || "Preview",
                  style: { width: "100%", maxHeight: "72vh", objectFit: "cover", display: "block" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#faf6ee" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: lightbox.caption || "" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
var import_jsx_runtime6 = require("react/jsx-runtime");
function HeroCoastal({
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  ctaUrl = "#menu",
  imageUrl
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
          subheadline && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
          ctaLabel && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
        imageUrl && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "div",
          {
            style: {
              borderRadius: "var(--radius-card, 1rem)",
              overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.12)"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
var import_jsx_runtime7 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("style", { children: `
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
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "kms-track", children: repeated.map((label, idx) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: label }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { style: { color: "var(--brand-primary, #e5a93c)" }, children: "\u2726" })
            ]
          },
          idx
        )) })
      ]
    }
  );
}

// src/components/menu-showcase/index.tsx
var import_react3 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
function MenuShowcase({
  heading,
  subtitle,
  items = [],
  gridMode = "grid"
}) {
  const layoutClass = gridMode === "flex" ? "platform-flex" : "platform-grid";
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))];
  const [activeCategory, setActiveCategory] = (0, import_react3.useState)("All");
  const [vegOnly, setVegOnly] = (0, import_react3.useState)(false);
  const filtered = items.filter((item) => {
    if (vegOnly && item.veg !== true) return false;
    if (activeCategory !== "All" && item.category !== activeCategory) return false;
    return true;
  });
  const hasVegItems = items.some((i) => typeof i.veg === "boolean");
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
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
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
            subtitle && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", fontSize: "1rem", maxWidth: "620px" }, children: subtitle })
          ] }),
          (categories.length > 1 || hasVegItems) && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }, children: [
            categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
            hasVegItems && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: layoutClass, children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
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
          item.image && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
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
                  typeof item.veg === "boolean" && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: item.title })
                ]
              }
            ),
            item.price && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { style: { fontWeight: 700, color: "var(--brand-primary, #b45309)", fontSize: "0.95rem", whiteSpace: "nowrap" }, children: item.price })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", lineHeight: 1.55, fontSize: "0.95rem" }, children: item.description })
        ]
      },
      idx
    )) })
  ] });
}

// src/components/michelin-editorial-hero/index.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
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
        heroImage && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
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
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: coordinates }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: hours })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: { maxWidth: "820px" }, children: [
                eyebrow && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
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
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
                subline && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }, children: [
                  primaryCta && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
                  secondaryCta && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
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
var import_react4 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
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
  const sectionRef = (0, import_react4.useRef)(null);
  const [scrollOffset, setScrollOffset] = (0, import_react4.useState)(0);
  (0, import_react4.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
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
        backgroundImage && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                "img",
                {
                  src: backgroundImage,
                  alt: "",
                  style: { width: "100%", height: "100%", objectFit: "cover", opacity: 0.28 }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                "div",
                {
                  style: {
                    transform: `translate3d(0, ${(scrollOffset * -16).toFixed(1)}px, 0)`,
                    transition: "transform 0.08s linear"
                  },
                  children: [
                    eyebrow && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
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
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "\u2726" }),
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: eyebrow })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
                    subline && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.85rem" }, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
                      secondaryLabel && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
              floatingImage && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                "div",
                {
                  style: {
                    transform: `translate3d(0, ${(scrollOffset * -36).toFixed(1)}px, 0)`,
                    transition: "transform 0.08s linear"
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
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
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
var import_react5 = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
function AnimatedStoryObject({ obj, index }) {
  const ref = (0, import_react5.useRef)(null);
  const [visible, setVisible] = (0, import_react5.useState)(false);
  (0, import_react5.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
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
        obj.image && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { style: { margin: 0, fontSize: "0.92rem", lineHeight: 1.55, color: "var(--brand-muted, #b8afa3)" }, children: obj.description })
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
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { id: "scroll-story", className: "sos-grid", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("style", { children: `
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
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "sos-sticky", children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
      intro && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { style: { margin: 0, fontSize: "1rem", lineHeight: 1.65, color: "var(--brand-muted, #b8afa3)" }, children: intro })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: objects.map((obj, idx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AnimatedStoryObject, { obj, index: idx }, idx)) })
  ] });
}

// src/components/sticky-reserve-bar/index.tsx
var import_react6 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
function StickyReserveBar({
  brandName = "Saffron & Coast",
  statusText = "Open Tonight \xB7 18:30 \u2013 23:00",
  ctaLabel = "Reserve a Table",
  ctaUrl = "/book-table",
  phone
}) {
  const [visible, setVisible] = (0, import_react6.useState)(false);
  (0, import_react6.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { style: { minWidth: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { style: { fontSize: "0.85rem", fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: brandName }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { style: { fontSize: "0.7rem", color: "rgba(250, 246, 238, 0.7)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: statusText })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }, children: [
          phone && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
var import_react7 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
function TastingMenuCourses({
  eyebrow = "Seasonal Chapters",
  heading,
  basePrice = "\u20B93,800 per guest",
  pairingPrice = "\u20B96,200 with Sommelier Pairing",
  courses = []
}) {
  const [withPairing, setWithPairing] = (0, import_react7.useState)(false);
  const [dietaryFilter, setDietaryFilter] = (0, import_react7.useState)("All");
  const dietaryOptions = ["All", ...Array.from(new Set(courses.map((c) => c.dietary).filter(Boolean)))];
  const visibleCourses = dietaryFilter === "All" ? courses : courses.filter((c) => c.dietary === dietaryFilter);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { id: "tasting-menu", style: { padding: "1rem 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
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
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
            eyebrow && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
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
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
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
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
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
    dietaryOptions.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }, children: dietaryOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "platform-grid", children: visibleCourses.map((course, idx) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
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
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
            course.image && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { style: { fontFamily: "monospace", fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-primary, #b45309)" }, children: [
                "COURSE ",
                course.chapter
              ] }),
              course.dietary && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)" }, children: course.dietary })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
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
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { margin: 0, fontSize: "0.92rem", lineHeight: 1.6, color: "var(--brand-muted, #78716c)" }, children: course.origin })
          ] }),
          withPairing && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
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
var import_jsx_runtime14 = require("react/jsx-runtime");
function TestimonialStrip({ heading, reviews = [] }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "platform-grid", children: reviews.map((rev, idx) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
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
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { style: { margin: "0 0 1rem 0", fontStyle: "italic", lineHeight: 1.6, color: "var(--brand-text, #1c1917)" }, children: [
            '"',
            rev.quote,
            '"'
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("footer", { style: { fontSize: "0.875rem", fontWeight: 600, color: "var(--brand-primary, #b45309)" }, children: [
            rev.author,
            rev.role ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { style: { color: "var(--brand-muted, #78716c)", fontWeight: 400 }, children: [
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
var import_react8 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
function TiltCard({ item }) {
  const [tilt, setTilt] = (0, import_react8.useState)({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
        item.image && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "div",
          {
            style: {
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "1rem",
              transform: "translateZ(24px)"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { transform: "translateZ(32px)" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.45rem" }, children: [
            item.tag && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
            item.price && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { style: { fontSize: "0.92rem", fontWeight: 700, color: "var(--brand-primary, #e5a93c)" }, children: item.price })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { style: { margin: 0, fontSize: "0.9rem", lineHeight: 1.55, color: "var(--brand-muted, #b8afa3)" }, children: item.description })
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
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { id: "menu-3d", children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { marginBottom: "2rem", maxWidth: "680px" }, children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #b8afa3)", lineHeight: 1.6 }, children: subtitle })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TiltCard, { item }, idx)) })
  ] });
}

// src/components/visit-concierge-strip/index.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("style", { children: `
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
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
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
          notes && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { style: { margin: "0 0 1.5rem 0", color: "var(--brand-muted, #78716c)", lineHeight: 1.6, fontSize: "0.95rem" }, children: notes }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.75rem" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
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
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "vcs-details", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Location" }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: { fontSize: "1rem", fontWeight: 500, color: "var(--brand-text, #1c1917)" }, children: address })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Hours" }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: { fontSize: "1rem", fontWeight: 500, color: "var(--brand-text, #1c1917)" }, children: hours })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Concierge" }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.95rem" }, children: [
              phone && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("a", { href: `tel:${phone}`, style: { color: "var(--brand-primary, #b45309)", fontWeight: 600, textDecoration: "none" }, children: phone }),
              email && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("a", { href: `mailto:${email}`, style: { color: "var(--brand-text, #1c1917)", textDecoration: "none" }, children: email })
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
//# sourceMappingURL=sections.cjs.map
