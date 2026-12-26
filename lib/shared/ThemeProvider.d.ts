import React from 'react';
export type ThemePresetId = 'antera' | 'saffron-ember' | 'kalingapatnam' | 'le-tosoro' | 'seadock' | 'maryadaramanna' | 'refined-one';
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
export declare function ThemeProvider({ theme, rootStyles, tokens, as: Tag, className, style, children, }: ThemeProviderProps): React.ReactElement;
//# sourceMappingURL=ThemeProvider.d.ts.map