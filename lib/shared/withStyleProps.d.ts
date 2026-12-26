import React from 'react';
import { THEME_PRESETS } from './themePresets';
import type { ThemeRootStyles } from './ThemeProvider';
export interface ComponentStyleProps {
    /** Inline CSS styles applied to the component root container. */
    styles?: React.CSSProperties;
    /** Standard React inline style alias, merged with `styles`. */
    style?: React.CSSProperties;
    /** Optional CSS class name applied to the component root container. */
    className?: string;
    /** Optional CSS custom property overrides (--brand-*, --font-*, --radius-*) scoped to this component. */
    rootStyles?: ThemeRootStyles;
}
/**
 * Wraps any UI component so it uniformly accepts `styles`, `style`, `className`,
 * and `rootStyles` props across both the npm library build and CDN ESM build.
 */
export declare function withStyleProps<P extends object>(Wrapped: React.ComponentType<P>, displayName?: string): React.ComponentType<P & ComponentStyleProps>;
export { THEME_PRESETS };
//# sourceMappingURL=withStyleProps.d.ts.map