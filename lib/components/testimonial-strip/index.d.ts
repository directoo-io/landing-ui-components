import React from 'react';
export interface TestimonialItem {
    author: string;
    quote: string;
    role?: string;
}
export interface TestimonialStripProps {
    heading: string;
    reviews?: TestimonialItem[];
}
export default function TestimonialStrip({ heading, reviews }: TestimonialStripProps): React.JSX.Element;
//# sourceMappingURL=index.d.ts.map