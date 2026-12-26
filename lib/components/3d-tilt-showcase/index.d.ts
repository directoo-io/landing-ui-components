import React from 'react';
export interface TiltCardItem {
    title: string;
    tag?: string;
    price?: string;
    description: string;
    image?: string;
}
export interface ThreeDTiltShowcaseProps {
    eyebrow?: string;
    heading?: string;
    subtitle?: string;
    items?: TiltCardItem[];
}
export default function ThreeDTiltShowcase({ eyebrow, heading, subtitle, items, }: ThreeDTiltShowcaseProps): React.JSX.Element;
//# sourceMappingURL=index.d.ts.map