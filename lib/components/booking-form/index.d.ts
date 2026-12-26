import React from 'react';
export interface BookingFormProps {
    type?: 'table' | 'catering' | 'franchise';
    brandName?: string;
    whatsappNumber?: string;
    tagline?: string;
    bannerImage?: string;
    franchiseCities?: string[];
}
export default function BookingForm({ type, brandName, whatsappNumber, tagline, bannerImage, franchiseCities, }: BookingFormProps): React.JSX.Element;
//# sourceMappingURL=index.d.ts.map