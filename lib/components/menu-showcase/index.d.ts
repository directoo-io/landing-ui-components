import React from 'react';
export interface MenuShowcaseItem {
    title: string;
    description: string;
    price?: string;
    image?: string;
    category?: string;
    veg?: boolean;
}
export interface MenuShowcaseProps {
    heading: string;
    subtitle?: string;
    items?: MenuShowcaseItem[];
    gridMode?: 'grid' | 'flex';
}
export default function MenuShowcase({ heading, subtitle, items, gridMode, }: MenuShowcaseProps): React.JSX.Element;
//# sourceMappingURL=index.d.ts.map