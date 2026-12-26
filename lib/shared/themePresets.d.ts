import React from 'react';
import { type BookingNavProps } from './bookingLinks';
export interface ThemePresetSpec {
    id: string;
    label: string;
    bg: string;
    surface: string;
    primary: string;
    accent: string;
    text: string;
    muted: string;
    fontHeading: string;
    fontBody: string;
}
export declare const THEME_PRESETS: Record<string, ThemePresetSpec>;
export declare function ThemedHeader({ themeKey, brandName, tagline, ctaLabel, ctaUrl, homeUrl, basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking, }: {
    themeKey: string;
    brandName?: string;
    tagline?: string;
    ctaLabel?: string;
    ctaUrl?: string;
    homeUrl?: string;
} & BookingNavProps): React.JSX.Element;
export declare function ThemedHero({ themeKey, eyebrow, headline, subline, ctaText, ctaUrl, heroImage, }: {
    themeKey: string;
    eyebrow?: string;
    headline?: string;
    subline?: string;
    ctaText?: string;
    ctaUrl?: string;
    heroImage?: string;
}): React.JSX.Element;
export declare function ThemedWhyUs({ themeKey, label, title, cards, }: {
    themeKey: string;
    label?: string;
    title?: string;
    cards?: Array<{
        icon?: string;
        title: string;
        description?: string;
        desc?: string;
    }>;
}): React.JSX.Element;
export declare function ThemedMenu({ themeKey, heading, subtitle, items, }: {
    themeKey: string;
    heading?: string;
    subtitle?: string;
    items?: Array<{
        title?: string;
        name?: string;
        description?: string;
        desc?: string;
        price?: string;
    }>;
}): React.JSX.Element;
export declare function ThemedTestimonials({ themeKey, heading, reviews, }: {
    themeKey: string;
    heading?: string;
    reviews?: Array<{
        author?: string;
        quote?: string;
        text?: string;
        role?: string;
    }>;
}): React.JSX.Element;
export declare function ThemedFooter({ themeKey, brandName, copyright, address, basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking, }: {
    themeKey: string;
    brandName?: string;
    copyright?: string;
    address?: string;
} & BookingNavProps): React.JSX.Element;
//# sourceMappingURL=themePresets.d.ts.map