import React from 'react';
export interface TastingCourse {
    chapter: string;
    title: string;
    origin: string;
    pairing?: string;
    dietary?: string;
    image?: string;
}
export interface TastingMenuCoursesProps {
    eyebrow?: string;
    heading: string;
    basePrice?: string;
    pairingPrice?: string;
    courses?: TastingCourse[];
}
export default function TastingMenuCourses({ eyebrow, heading, basePrice, pairingPrice, courses, }: TastingMenuCoursesProps): React.JSX.Element;
//# sourceMappingURL=index.d.ts.map