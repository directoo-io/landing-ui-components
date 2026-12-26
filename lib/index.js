import {
  Component as Component31,
  Component2 as Component32,
  Component3 as Component33,
  Component4 as Component34,
  Component5 as Component35,
  Component6 as Component36
} from "./chunks/chunk-HAQUO7VG.js";
import {
  Component as Component37,
  Component2 as Component38,
  Component3 as Component39,
  Component4 as Component40,
  Component5 as Component41,
  Component6 as Component42
} from "./chunks/chunk-M6HV57WB.js";
import {
  ACETERNITY_CSS,
  AceternityStyleOnce,
  AuroraHero,
  BentoGridSection,
  BorderBeamSection,
  GlowingCardsSection,
  InfiniteMovingCardsSection,
  LampEffectHero,
  NumberTickerSection,
  ParallaxGallerySection,
  ShimmerCtaSection,
  SpotlightHero
} from "./chunks/chunk-OOEGMKN4.js";
import {
  ChefsTableStory,
  CtaBanner,
  EditorialBentoGallery,
  HeroCoastal,
  KineticMarqueeStrip,
  MenuShowcase,
  MichelinEditorialHero,
  ParallaxStoryHero,
  ScrollObjectStory,
  StickyReserveBar,
  TastingMenuCourses,
  TestimonialStrip,
  ThreeDTiltShowcase,
  VisitConciergeStrip
} from "./chunks/chunk-UMDN7FLE.js";
import {
  Component,
  Component2,
  Component3,
  Component4,
  Component5,
  Component6
} from "./chunks/chunk-JL5HNTXT.js";
import {
  Component as Component7,
  Component2 as Component8,
  Component3 as Component9,
  Component4 as Component10,
  Component5 as Component11,
  Component6 as Component12
} from "./chunks/chunk-U6TO5MGU.js";
import {
  Component as Component13,
  Component2 as Component14,
  Component3 as Component15,
  Component4 as Component16,
  Component5 as Component17,
  Component6 as Component18
} from "./chunks/chunk-RRJGFLJ5.js";
import {
  Component as Component19,
  Component2 as Component20,
  Component3 as Component21,
  Component4 as Component22,
  Component5 as Component23,
  Component6 as Component24
} from "./chunks/chunk-JBAIIOGX.js";
import {
  Component as Component25,
  Component2 as Component26,
  Component3 as Component27,
  Component4 as Component28,
  Component5 as Component29,
  Component6 as Component30
} from "./chunks/chunk-OXFWJHIS.js";
import {
  THEME_PRESETS,
  ThemedFooter,
  ThemedHeader,
  ThemedHero,
  ThemedMenu,
  ThemedTestimonials,
  ThemedWhyUs
} from "./chunks/chunk-2VG4VKKD.js";

// src/shared/ThemeProvider.tsx
import { jsx } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx(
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
export {
  ACETERNITY_CSS,
  ParallaxGallerySection as Acet3dGallery,
  AuroraHero as AcetAuroraHero,
  BentoGridSection as AcetBentoGrid,
  GlowingCardsSection as AcetGlowCards,
  LampEffectHero as AcetLampHero,
  InfiniteMovingCardsSection as AcetMovingCards,
  SpotlightHero as AcetSpotlightHero,
  AceternityStyleOnce,
  Component6 as AnteraFooter,
  Component as AnteraHeader,
  Component2 as AnteraHero,
  Component4 as AnteraMenu,
  Component5 as AnteraTestimonials,
  Component3 as AnteraWhy,
  ChefsTableStory,
  CtaBanner,
  EditorialBentoGallery,
  HeroCoastal,
  Component18 as KalingapatnamFooter,
  Component13 as KalingapatnamHeader,
  Component14 as KalingapatnamHero,
  Component16 as KalingapatnamMenu,
  Component17 as KalingapatnamTestimonials,
  Component15 as KalingapatnamWhy,
  KineticMarqueeStrip,
  Component24 as LeTosoroFooter,
  Component19 as LeTosoroHeader,
  Component20 as LeTosoroHero,
  Component22 as LeTosoroMenu,
  Component23 as LeTosoroTestimonials,
  Component21 as LeTosoroWhy,
  BorderBeamSection as MagicBorderBeam,
  NumberTickerSection as MagicNumberTicker,
  ShimmerCtaSection as MagicShimmerCta,
  Component36 as MaryadaramannaFooter,
  Component31 as MaryadaramannaHeader,
  Component32 as MaryadaramannaHero,
  Component34 as MaryadaramannaMenu,
  Component35 as MaryadaramannaTestimonials,
  Component33 as MaryadaramannaWhy,
  MenuShowcase,
  MichelinEditorialHero,
  ParallaxStoryHero,
  Component42 as RefinedOneFooter,
  Component37 as RefinedOneHeader,
  Component38 as RefinedOneHero,
  Component40 as RefinedOneMenu,
  Component41 as RefinedOneTestimonials,
  Component39 as RefinedOneWhy,
  Component12 as SaffronEmberFooter,
  Component7 as SaffronEmberHeader,
  Component8 as SaffronEmberHero,
  Component10 as SaffronEmberMenu,
  Component11 as SaffronEmberTestimonials,
  Component9 as SaffronEmberWhy,
  ScrollObjectStory,
  Component30 as SeadockFooter,
  Component25 as SeadockHeader,
  Component26 as SeadockHero,
  Component28 as SeadockMenu,
  Component29 as SeadockTestimonials,
  Component27 as SeadockWhy,
  StickyReserveBar,
  THEME_PRESETS,
  TastingMenuCourses,
  TestimonialStrip,
  ThemeProvider,
  ThemedFooter,
  ThemedHeader,
  ThemedHero,
  ThemedMenu,
  ThemedTestimonials,
  ThemedWhyUs,
  ThreeDTiltShowcase as Tilt3dShowcase,
  VisitConciergeStrip
};
//# sourceMappingURL=index.js.map
