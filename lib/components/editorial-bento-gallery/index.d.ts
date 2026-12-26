import React from 'react';
export interface GalleryPhoto {
    url: string;
    caption?: string;
    tag?: string;
}
export interface EditorialBentoGalleryProps {
    eyebrow?: string;
    heading?: string;
    subtitle?: string;
    photos?: GalleryPhoto[];
}
export default function EditorialBentoGallery({ eyebrow, heading, subtitle, photos, }: EditorialBentoGalleryProps): React.JSX.Element;
//# sourceMappingURL=index.d.ts.map