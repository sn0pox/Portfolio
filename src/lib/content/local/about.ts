import type { About } from '../types';
import portrait from '../../../assets/about/portrait.jpg';

export const about: About = {
  headline: 'A developer with a designer’s eye.',
  intro:
    'I’m Elias — an independent creative developer working between Lisbon and the internet. I make sites that feel composed, move with intention, and load like they mean it.',
  bio: [
    'I started in a small studio in 2018, cutting PSDs into pages and learning why the good ones felt different. Eight years later I still care about the same things: rhythm, restraint, and the half-second before something happens.',
    'My work sits where design and engineering overlap. I prototype in the browser, art-direct with type, and build the systems that keep a site coherent after launch. I like projects with a point of view — and clients who want one.',
    'When I’m not shipping, I’m walking the Sintra hills with a camera, collecting textures, or rebuilding the same shader for the fourth time.',
  ],
  portrait,
  portraitAlt: 'A quiet studio interior with a long table, large windows and afternoon light',
  timeline: [
    {
      year: '2018',
      title: 'Junior developer',
      org: 'Studio Norte',
      note: 'First production sites, first lessons in scope.',
    },
    {
      year: '2020',
      title: 'Interaction developer',
      org: 'Field Office',
      note: 'Motion systems for cultural and fashion clients.',
    },
    {
      year: '2022',
      title: 'Independent practice',
      org: 'Lisbon',
      note: 'Design and build, end to end, for studios and founders.',
    },
    {
      year: '2024',
      title: 'Design systems lead',
      org: 'Atlas Climate',
      note: 'Eleven primitives, four products, one language.',
    },
    {
      year: '2026',
      title: 'Studio of one',
      org: 'Elias Vane',
      note: 'Select projects, long relationships, no filler.',
    },
  ],
  tools: [
    'Astro',
    'React',
    'TypeScript',
    'Three.js',
    'GSAP',
    'Lenis',
    'Figma',
    'Blender',
    'Sanity',
    'Vercel',
  ],
  recognition: [
    'Awwwards — Site of the Day, 2025',
    'FWA — Site of the Day, 2024',
    'CSS Design Awards — Best Innovation, 2024',
    'Type Directors Club — Certificate of Excellence, 2023',
  ],
  stats: [
    { value: '08', label: 'Years practising' },
    { value: '42', label: 'Projects shipped' },
    { value: '09', label: 'Awards & features' },
    { value: '04', label: 'Countries worked' },
  ],
};
