import React from 'react';
export type ThemePresetId = 'antera' | 'saffron-ember' | 'kalingapatnam' | 'le-tosoro' | 'seadock' | 'maryadaramanna' | 'refined-one';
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
export declare function ThemeProvider({ theme, tokens, as: Tag, className, style, children, }: ThemeProviderProps): React.ReactElement;
//# sourceMappingURL=ThemeProvider.d.ts.map