import React from 'react';
export interface ScrollStoryObject {
    step: string;
    title: string;
    description: string;
    image?: string;
}
export interface ScrollObjectStoryProps {
    eyebrow?: string;
    heading?: string;
    intro?: string;
    objects?: ScrollStoryObject[];
}
export default function ScrollObjectStory({ eyebrow, heading, intro, objects, }: ScrollObjectStoryProps): React.JSX.Element;
//# sourceMappingURL=index.d.ts.map