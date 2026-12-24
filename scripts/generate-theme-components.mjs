import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base = path.resolve(__dirname, '../src/components');

const themes = [
  ['antera', 'AnTeRa', 'AnTeRa Kitchen & Bar'],
  ['saffron-ember', 'Saffron & Ember', 'Saffron & Ember'],
  ['kalingapatnam', 'New Kalingapatnam', 'New Kalingapatnam'],
  ['le-tosoro', 'Le Tosoro', 'Le Tosoro Artisanal'],
  ['seadock', 'Seadock', 'Seadock Coastal'],
  ['maryadaramanna', 'Maryadaramanna', 'Maryadaramanna Royal'],
  ['refined-one', '4M Biryani', '4M Biryani House'],
];

const slots = [
  {
    key: 'header',
    label: 'Header',
    category: 'header',
    comp: 'ThemedHeader',
    schema: {
      type: 'object',
      required: ['brandName'],
      properties: {
        brandName: { type: 'string', title: 'Brand Name' },
        tagline: { type: 'string', title: 'Tagline' },
        ctaLabel: { type: 'string', title: 'CTA Label' },
        ctaUrl: { type: 'string', format: 'uri', title: 'CTA URL' },
      },
    },
    defaults: (b) => ({
      brandName: b,
      tagline: 'Crafted Fresh Daily',
      ctaLabel: 'Order Now',
      ctaUrl: '#menu',
    }),
  },
  {
    key: 'hero',
    label: 'Hero',
    category: 'hero',
    comp: 'ThemedHero',
    schema: {
      type: 'object',
      required: ['headline'],
      properties: {
        eyebrow: { type: 'string', title: 'Eyebrow' },
        headline: { type: 'string', title: 'Headline' },
        subline: { type: 'string', format: 'textarea', title: 'Subline' },
        ctaText: { type: 'string', title: 'CTA Text' },
        ctaUrl: { type: 'string', format: 'uri', title: 'CTA URL' },
        heroImage: { type: 'string', format: 'image', title: 'Hero Image URL' },
      },
    },
    defaults: (b) => ({
      eyebrow: b,
      headline: 'Honest Food, Crafted with Care.',
      subline: 'Freshly prepared dishes and warm dining.',
      ctaText: 'Order Now',
      ctaUrl: '#menu',
      heroImage: '',
    }),
  },
  {
    key: 'why',
    label: 'Why Us',
    category: 'section',
    comp: 'ThemedWhyUs',
    schema: {
      type: 'object',
      required: ['title'],
      properties: {
        label: { type: 'string', title: 'Label' },
        title: { type: 'string', title: 'Title' },
        cards: {
          type: 'array',
          title: 'Cards',
          items: {
            type: 'object',
            properties: {
              icon: { type: 'string', title: 'Icon' },
              title: { type: 'string', title: 'Title' },
              description: { type: 'string', format: 'textarea', title: 'Description' },
            },
          },
        },
      },
    },
    defaults: () => ({
      label: 'Why Choose Us',
      title: 'Our Culinary Promise',
      cards: [
        { icon: '🔥', title: 'Zero Commission', description: 'Direct ordering from our kitchen.' },
        { icon: '🌿', title: 'Fresh Spices', description: 'Ground daily in-house.' },
        { icon: '⚡', title: 'Fast Delivery', description: 'Hot to your doorstep.' },
      ],
    }),
  },
  {
    key: 'menu',
    label: 'Menu Grid',
    category: 'section',
    comp: 'ThemedMenu',
    schema: {
      type: 'object',
      required: ['heading'],
      properties: {
        heading: { type: 'string', title: 'Heading' },
        subtitle: { type: 'string', title: 'Subtitle' },
        items: {
          type: 'array',
          title: 'Menu Items',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string', title: 'Dish' },
              description: { type: 'string', format: 'textarea', title: 'Description' },
              price: { type: 'string', title: 'Price' },
            },
          },
        },
      },
    },
    defaults: () => ({
      heading: 'Signature Specials',
      subtitle: 'Crafted fresh to order.',
      items: [
        { title: 'Chef Special Platter', description: 'Signature starters & mains.', price: '₹420' },
        { title: 'Heritage Biryani', description: 'Slow-cooked aromatic rice.', price: '₹360' },
        { title: 'Artisan Dessert', description: 'House-made sweet finish.', price: '₹220' },
      ],
    }),
  },
  {
    key: 'testimonials',
    label: 'Testimonials',
    category: 'section',
    comp: 'ThemedTestimonials',
    schema: {
      type: 'object',
      required: ['heading'],
      properties: {
        heading: { type: 'string', title: 'Heading' },
        reviews: {
          type: 'array',
          title: 'Reviews',
          items: {
            type: 'object',
            properties: {
              author: { type: 'string', title: 'Author' },
              quote: { type: 'string', format: 'textarea', title: 'Quote' },
              role: { type: 'string', title: 'Role' },
            },
          },
        },
      },
    },
    defaults: () => ({
      heading: 'Guest Voices',
      reviews: [
        { author: 'Ananya R.', quote: 'Unforgettable flavours and warm hospitality.', role: 'Google Review' },
        { author: 'Karthik M.', quote: 'Fast direct delivery every time.', role: 'Regular Guest' },
      ],
    }),
  },
  {
    key: 'footer',
    label: 'Footer',
    category: 'footer',
    comp: 'ThemedFooter',
    schema: {
      type: 'object',
      required: ['brandName'],
      properties: {
        brandName: { type: 'string', title: 'Brand Name' },
        copyright: { type: 'string', title: 'Copyright' },
        address: { type: 'string', title: 'Address' },
      },
    },
    defaults: (b) => ({
      brandName: b,
      copyright: '© 2026 All rights reserved.',
      address: 'Hyderabad, India',
    }),
  },
];

let count = 0;
for (const [slug, shortName, fullBrand] of themes) {
  for (const s of slots) {
    const id = `${slug}-${s.key}`;
    const dir = path.join(base, id);
    fs.mkdirSync(dir, { recursive: true });
    const manifest = {
      id,
      name: `${shortName} ${s.label}`,
      version: '1.0.0',
      category: s.category,
      entry: 'index.tsx',
      description: `${shortName} themed ${s.label} section.`,
      propsSchema: s.schema,
      defaultProps: s.defaults(fullBrand),
    };
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2));
    const tsx = [
      `import React from 'react';`,
      `import { ${s.comp} } from '../../shared/themePresets';`,
      '',
      'export default function Component(props: any) {',
      `  return <${s.comp} themeKey="${slug}" {...props} />;`,
      '}',
      '',
    ].join('\n');
    fs.writeFileSync(path.join(dir, 'index.tsx'), tsx);
    count++;
  }
}

console.log(`Generated ${count} theme components!`);
