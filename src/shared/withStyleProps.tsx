import React from 'react';
import { THEME_PRESETS } from './themePresets';
import type { ThemeRootStyles } from './ThemeProvider';

export interface CardStyleOverrides {
  bg?: string;
  borderColor?: string;
  radius?: string;
  padding?: string;
  shadow?: string;
}

export interface ComponentStyleOverrides {
  backgroundColor?: string;
  containerRadius?: string;
  containerShadow?: string;
  headingColor?: string;
  headingSize?: string;
  bodyColor?: string;
  textColor?: string;
  bodySize?: string;
  fontFamily?: string;
  headingWeight?: string;
  lineHeight?: string;
  letterSpacing?: string;
  cardBg?: string;
  cardBorderColor?: string;
  cardRadius?: string;
  borderRadius?: string;
  cardPadding?: string;
  cardShadow?: string;
  shadow?: string;
  buttonBg?: string;
  buttonText?: string;
  buttonRadius?: string;
}

export interface ComponentStyleProps {
  /** Inline CSS styles applied to the component root container. */
  styles?: React.CSSProperties;
  /** Standard React inline style alias, merged with `styles`. */
  style?: React.CSSProperties;
  /** Optional CSS class name applied to the component root container. */
  className?: string;
  /** Optional CSS custom property overrides (--brand-*, --font-*, --radius-*) scoped to this component. */
  rootStyles?: ThemeRootStyles;
  /** Optional card-level style overrides (--card-bg, --card-border, --radius-card, --card-padding, --card-shadow). */
  cardStyles?: CardStyleOverrides;
  /** Component- and card-level style overrides (compatible with @platform/core StyleOverrides). */
  styleOverrides?: ComponentStyleOverrides;
}

function resolveStyleVars(
  rootStyles?: ThemeRootStyles,
  cardStyles?: CardStyleOverrides,
  styleOverrides?: ComponentStyleOverrides,
): React.CSSProperties | undefined {
  if (!rootStyles && !cardStyles && !styleOverrides) return undefined;
  const vars: Record<string, string> = {};

  if (rootStyles) {
    if (rootStyles.bg) vars['--brand-bg'] = rootStyles.bg;
    if (rootStyles.surface) {
      vars['--brand-surface'] = rootStyles.surface;
      vars['--card-bg'] = rootStyles.surface;
    }
    if (rootStyles.primary) vars['--brand-primary'] = rootStyles.primary;
    if (rootStyles.accent) vars['--brand-accent'] = rootStyles.accent;
    if (rootStyles.text) {
      vars['--brand-text'] = rootStyles.text;
      vars['--section-text-color'] = rootStyles.text;
    }
    if (rootStyles.muted) {
      vars['--brand-muted'] = rootStyles.muted;
      vars['--section-muted-color'] = rootStyles.muted;
    }
    if (rootStyles.fontHeading) {
      vars['--font-heading'] = rootStyles.fontHeading;
      vars['--font-display'] = rootStyles.fontHeading;
    }
    if (rootStyles.fontBody) vars['--font-body'] = rootStyles.fontBody;
    if (rootStyles.radiusCard) {
      vars['--radius-card'] = rootStyles.radiusCard;
      vars['--acet-radius'] = rootStyles.radiusCard;
    }
    if (rootStyles.radiusButton) vars['--radius-button'] = rootStyles.radiusButton;
    if (rootStyles.containerMaxWidth) {
      vars['--section-container-max-width'] = rootStyles.containerMaxWidth;
    }
  }

  if (styleOverrides) {
    if (styleOverrides.backgroundColor) {
      vars['--section-bg'] = styleOverrides.backgroundColor;
      vars['--acet-bg'] = styleOverrides.backgroundColor;
    }
    if (styleOverrides.containerRadius) {
      vars['--section-radius'] = styleOverrides.containerRadius;
      vars.borderRadius = styleOverrides.containerRadius;
    }
    if (styleOverrides.containerShadow) {
      vars['--section-shadow'] = styleOverrides.containerShadow;
      vars.boxShadow = styleOverrides.containerShadow;
    }
    if (styleOverrides.headingColor) vars['--section-heading-color'] = styleOverrides.headingColor;
    if (styleOverrides.headingSize) vars['--section-heading-size'] = styleOverrides.headingSize;
    if (styleOverrides.bodyColor || styleOverrides.textColor) {
      const c = styleOverrides.bodyColor || styleOverrides.textColor!;
      vars['--brand-text'] = c;
      vars['--brand-muted'] = c;
      vars['--section-text-color'] = c;
      vars['--section-muted-color'] = c;
      vars['--acet-muted'] = c;
    }
    if (styleOverrides.bodySize) vars['--section-body-size'] = styleOverrides.bodySize;
    if (styleOverrides.fontFamily) {
      vars['--section-font-family'] = styleOverrides.fontFamily;
      vars['--font-heading'] = styleOverrides.fontFamily;
      vars['--font-body'] = styleOverrides.fontFamily;
    }
    if (styleOverrides.headingWeight) vars['--section-heading-weight'] = styleOverrides.headingWeight;
    if (styleOverrides.lineHeight) vars['--section-line-height'] = styleOverrides.lineHeight;
    if (styleOverrides.letterSpacing) vars['--section-letter-spacing'] = styleOverrides.letterSpacing;
    if (styleOverrides.cardBg) {
      vars['--brand-surface'] = styleOverrides.cardBg;
      vars['--card-bg'] = styleOverrides.cardBg;
      vars['--acet-surface'] = styleOverrides.cardBg;
    }
    if (styleOverrides.cardBorderColor) {
      vars['--card-border'] = styleOverrides.cardBorderColor;
      vars['--acet-border'] = styleOverrides.cardBorderColor;
    }
    if (styleOverrides.cardRadius || styleOverrides.borderRadius) {
      const r = styleOverrides.cardRadius || styleOverrides.borderRadius!;
      vars['--radius-card'] = r;
      vars['--acet-radius'] = r;
    }
    if (styleOverrides.cardPadding) vars['--card-padding'] = styleOverrides.cardPadding;
    if (styleOverrides.cardShadow || styleOverrides.shadow) {
      vars['--card-shadow'] = styleOverrides.cardShadow || styleOverrides.shadow!;
    }
    if (styleOverrides.buttonBg) {
      vars['--brand-primary'] = styleOverrides.buttonBg;
      vars['--btn-bg'] = styleOverrides.buttonBg;
      vars['--acet-primary'] = styleOverrides.buttonBg;
    }
    if (styleOverrides.buttonText) vars['--btn-text'] = styleOverrides.buttonText;
    if (styleOverrides.buttonRadius) vars['--radius-button'] = styleOverrides.buttonRadius;
  }

  if (cardStyles) {
    if (cardStyles.bg) {
      vars['--brand-surface'] = cardStyles.bg;
      vars['--card-bg'] = cardStyles.bg;
      vars['--acet-surface'] = cardStyles.bg;
    }
    if (cardStyles.borderColor) {
      vars['--card-border'] = cardStyles.borderColor;
      vars['--acet-border'] = cardStyles.borderColor;
    }
    if (cardStyles.radius) {
      vars['--radius-card'] = cardStyles.radius;
      vars['--acet-radius'] = cardStyles.radius;
    }
    if (cardStyles.padding) vars['--card-padding'] = cardStyles.padding;
    if (cardStyles.shadow) vars['--card-shadow'] = cardStyles.shadow;
  }

  return vars as React.CSSProperties;
}

/**
 * Wraps any UI component so it uniformly accepts `styles`, `style`, `className`,
 * `rootStyles`, `cardStyles`, and `styleOverrides` props across both the npm
 * library build and CDN ESM build.
 */
export function withStyleProps<P extends object>(
  Wrapped: React.ComponentType<P>,
  displayName?: string,
): React.ComponentType<P & ComponentStyleProps> {
  const StyledComponent: React.FC<P & ComponentStyleProps> = ({
    styles,
    style,
    className,
    rootStyles,
    cardStyles,
    styleOverrides,
    ...rest
  }) => {
    const hasWrapperProps = Boolean(
      styles || style || className || rootStyles || cardStyles || styleOverrides,
    );
    if (!hasWrapperProps) {
      return <Wrapped {...(rest as P)} />;
    }

    const styleVars = resolveStyleVars(rootStyles, cardStyles, styleOverrides);
    const mergedStyle: React.CSSProperties = {
      ...styleVars,
      ...style,
      ...styles,
    };

    return (
      <div className={className} style={mergedStyle}>
        <Wrapped {...(rest as P)} />
      </div>
    );
  };

  StyledComponent.displayName =
    displayName || Wrapped.displayName || Wrapped.name || 'StyledComponent';
  return StyledComponent;
}

export { THEME_PRESETS };
