import {
  MaryadaramannaFooter,
  MaryadaramannaHeader,
  MaryadaramannaHero,
  MaryadaramannaMenu,
  MaryadaramannaTestimonials,
  MaryadaramannaWhy
} from "./chunks/chunk-FUVQN27W.js";
import {
  RefinedOneFooter,
  RefinedOneHeader,
  RefinedOneHero,
  RefinedOneMenu,
  RefinedOneTestimonials,
  RefinedOneWhy
} from "./chunks/chunk-ZZPKBOGE.js";
import {
  ACETERNITY_CSS,
  Acet3dGallery,
  AcetAuroraHero,
  AcetBentoGrid,
  AcetGlowCards,
  AcetLampHero,
  AcetMovingCards,
  AcetSpotlightHero,
  AceternityStyleOnce,
  MagicBorderBeam,
  MagicNumberTicker,
  MagicShimmerCta
} from "./chunks/chunk-7TKLYHOY.js";
import {
  BookingForm,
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
  Tilt3dShowcase,
  VisitConciergeStrip
} from "./chunks/chunk-X7IJIVJO.js";
import {
  AnteraFooter,
  AnteraHeader,
  AnteraHero,
  AnteraMenu,
  AnteraTestimonials,
  AnteraWhy
} from "./chunks/chunk-W4IZ34RR.js";
import {
  SaffronEmberFooter,
  SaffronEmberHeader,
  SaffronEmberHero,
  SaffronEmberMenu,
  SaffronEmberTestimonials,
  SaffronEmberWhy
} from "./chunks/chunk-4IUUSBRL.js";
import {
  KalingapatnamFooter,
  KalingapatnamHeader,
  KalingapatnamHero,
  KalingapatnamMenu,
  KalingapatnamTestimonials,
  KalingapatnamWhy
} from "./chunks/chunk-SE3ZFAQ2.js";
import {
  LeTosoroFooter,
  LeTosoroHeader,
  LeTosoroHero,
  LeTosoroMenu,
  LeTosoroTestimonials,
  LeTosoroWhy
} from "./chunks/chunk-VLBT6D4G.js";
import {
  SeadockFooter,
  SeadockHeader,
  SeadockHero,
  SeadockMenu,
  SeadockTestimonials,
  SeadockWhy
} from "./chunks/chunk-I5QETVCH.js";
import {
  THEME_PRESETS,
  ThemedFooter,
  ThemedHeader,
  ThemedHero,
  ThemedMenu,
  ThemedTestimonials,
  ThemedWhyUs,
  withStyleProps
} from "./chunks/chunk-W7EWWWPO.js";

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
  Acet3dGallery,
  AcetAuroraHero,
  AcetBentoGrid,
  AcetGlowCards,
  AcetLampHero,
  AcetMovingCards,
  AcetSpotlightHero,
  AceternityStyleOnce,
  AnteraFooter,
  AnteraHeader,
  AnteraHero,
  AnteraMenu,
  AnteraTestimonials,
  AnteraWhy,
  BookingForm,
  ChefsTableStory,
  CtaBanner,
  EditorialBentoGallery,
  HeroCoastal,
  KalingapatnamFooter,
  KalingapatnamHeader,
  KalingapatnamHero,
  KalingapatnamMenu,
  KalingapatnamTestimonials,
  KalingapatnamWhy,
  KineticMarqueeStrip,
  LeTosoroFooter,
  LeTosoroHeader,
  LeTosoroHero,
  LeTosoroMenu,
  LeTosoroTestimonials,
  LeTosoroWhy,
  MagicBorderBeam,
  MagicNumberTicker,
  MagicShimmerCta,
  MaryadaramannaFooter,
  MaryadaramannaHeader,
  MaryadaramannaHero,
  MaryadaramannaMenu,
  MaryadaramannaTestimonials,
  MaryadaramannaWhy,
  MenuShowcase,
  MichelinEditorialHero,
  ParallaxStoryHero,
  RefinedOneFooter,
  RefinedOneHeader,
  RefinedOneHero,
  RefinedOneMenu,
  RefinedOneTestimonials,
  RefinedOneWhy,
  SaffronEmberFooter,
  SaffronEmberHeader,
  SaffronEmberHero,
  SaffronEmberMenu,
  SaffronEmberTestimonials,
  SaffronEmberWhy,
  ScrollObjectStory,
  SeadockFooter,
  SeadockHeader,
  SeadockHero,
  SeadockMenu,
  SeadockTestimonials,
  SeadockWhy,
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
  Tilt3dShowcase,
  VisitConciergeStrip,
  withStyleProps
};
//# sourceMappingURL=index.js.map
