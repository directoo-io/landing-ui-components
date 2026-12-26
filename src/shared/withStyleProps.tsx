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

function resolveRootVars(rootStyles?: ThemeRootStyles): React.CSSProperties | undefined {
  if (!rootStyles) return undefined;
  const vars: Record<string, string> = {};
  if (rootStyles.bg) vars['--brand-bg'] = rootStyles.bg;
  if (rootStyles.surface) vars['--brand-surface'] = rootStyles.surface;
  if (rootStyles.primary) vars['--brand-primary'] = rootStyles.primary;
  if (rootStyles.accent) vars['--brand-accent'] = rootStyles.accent;
  if (rootStyles.text) vars['--brand-text'] = rootStyles.text;
  if (rootStyles.muted) vars['--brand-muted'] = rootStyles.muted;
  if (rootStyles.fontHeading) {
    vars['--font-heading'] = rootStyles.fontHeading;
    vars['--font-display'] = rootStyles.fontHeading;
  }
  if (rootStyles.fontBody) vars['--font-body'] = rootStyles.fontBody;
  if (rootStyles.radiusCard) vars['--radius-card'] = rootStyles.radiusCard;
  if (rootStyles.radiusButton) vars['--radius-button'] = rootStyles.radiusButton;
  if (rootStyles.containerMaxWidth) {
    vars['--section-container-max-width'] = rootStyles.containerMaxWidth;
  }
  return vars as React.CSSProperties;
}

/**
 * Wraps any UI component so it uniformly accepts `styles`, `style`, `className`,
 * and `rootStyles` props across both the npm library build and CDN ESM build.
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
    ...rest
  }) => {
    const hasWrapperProps = Boolean(styles || style || className || rootStyles);
    if (!hasWrapperProps) {
      return <Wrapped {...(rest as P)} />;
    }

    const rootVars = resolveRootVars(rootStyles);
    const mergedStyle: React.CSSProperties = {
      ...rootVars,
      ...style,
      ...styles,
    };

    return (
      <div className={className} style={mergedStyle}>
        <Wrapped {...(rest as P)} />
      </div>
    );
  };

  StyledComponent.displayName = displayName || Wrapped.displayName || Wrapped.name || 'StyledComponent';
  return StyledComponent;
}

export { THEME_PRESETS };
