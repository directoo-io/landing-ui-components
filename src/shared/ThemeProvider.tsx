import React from 'react';
import { THEME_PRESETS } from './themePresets';

export type ThemePresetId =
  | 'antera'
  | 'saffron-ember'
  | 'kalingapatnam'
  | 'le-tosoro'
  | 'seadock'
  | 'maryadaramanna'
  | 'refined-one';

export interface ThemeRootStyles {
  bg?: string;
  surface?: string;
  primary?: string;
  accent?: string;
  text?: string;
  muted?: string;
  fontHeading?: string;
  fontBody?: string;
  radiusCard?: string;
  radiusButton?: string;
  containerMaxWidth?: string;
}

/** @deprecated Use `ThemeRootStyles` instead. */
export type ThemeTokenOverrides = ThemeRootStyles;

export interface ThemeProviderProps {
  /** Named preset from THEME_PRESETS (defaults to 'antera'). */
  theme?: ThemePresetId | (string & {});
  /** Optional root style overrides merged on top of the selected preset. */
  rootStyles?: ThemeRootStyles;
  /** @deprecated Use `rootStyles` instead. */
  tokens?: ThemeRootStyles;
  /** Wrapper element tag (defaults to 'div'). */
  as?: 'div' | 'main' | 'section';
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Provides CSS custom properties (--brand-*, --font-*, --radius-*, --section-*)
 * to all nested @directoo/landing-ui-components sections.
 */
export function ThemeProvider({
  theme = 'antera',
  rootStyles,
  tokens,
  as: Tag = 'div',
  className,
  style,
  children,
}: ThemeProviderProps): React.ReactElement {
  const preset = THEME_PRESETS[theme] ?? THEME_PRESETS.antera;
  const overrides = rootStyles ?? tokens;

  const cssVars: Record<string, string> = {
    '--brand-bg': overrides?.bg ?? preset.bg,
    '--brand-surface': overrides?.surface ?? preset.surface,
    '--brand-primary': overrides?.primary ?? preset.primary,
    '--brand-accent': overrides?.accent ?? preset.accent,
    '--brand-text': overrides?.text ?? preset.text,
    '--brand-muted': overrides?.muted ?? preset.muted,
    '--font-heading': overrides?.fontHeading ?? preset.fontHeading,
    '--font-display': overrides?.fontHeading ?? preset.fontHeading,
    '--font-body': overrides?.fontBody ?? preset.fontBody,
    '--radius-card': overrides?.radiusCard ?? '16px',
    '--radius-button': overrides?.radiusButton ?? '9999px',
    '--section-container-max-width': overrides?.containerMaxWidth ?? '1200px',
  };

  return (
    <Tag
      className={className}
      style={{
        ...(cssVars as React.CSSProperties),
        backgroundColor: 'var(--brand-bg)',
        color: 'var(--brand-text)',
        fontFamily: 'var(--font-body)',
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
