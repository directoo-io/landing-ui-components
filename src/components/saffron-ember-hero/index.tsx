import React from 'react';
import { ThemedHero } from '../../shared/themePresets';

export default function Component(props: any) {
  return <ThemedHero themeKey="saffron-ember" {...props} />;
}
