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

export interface ThemeTokenOverrides {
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

export interface ThemeProviderProps {
  /** Named preset from THEME_PRESETS (defaults to 'antera'). */
  theme?: ThemePresetId | (string & {});
  /** Optional token overrides merged on top of the selected preset. */
  tokens?: ThemeTokenOverrides;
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
  tokens,
  as: Tag = 'div',
  className,
  style,
  children,
}: ThemeProviderProps): React.ReactElement {
  const preset = THEME_PRESETS[theme] ?? THEME_PRESETS.antera;

  const cssVars: Record<string, string> = {
    '--brand-bg': tokens?.bg ?? preset.bg,
    '--brand-surface': tokens?.surface ?? preset.surface,
    '--brand-primary': tokens?.primary ?? preset.primary,
    '--brand-accent': tokens?.accent ?? preset.accent,
    '--brand-text': tokens?.text ?? preset.text,
    '--brand-muted': tokens?.muted ?? preset.muted,
    '--font-heading': tokens?.fontHeading ?? preset.fontHeading,
    '--font-display': tokens?.fontHeading ?? preset.fontHeading,
    '--font-body': tokens?.fontBody ?? preset.fontBody,
    '--radius-card': tokens?.radiusCard ?? '16px',
    '--radius-button': tokens?.radiusButton ?? '9999px',
    '--section-container-max-width': tokens?.containerMaxWidth ?? '1200px',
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
