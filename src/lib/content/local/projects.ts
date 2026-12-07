import type { Project } from '../types';
import verdantCover from '../../../assets/work/verdant/cover.jpg';
import verdant02 from '../../../assets/work/verdant/02.jpg';
import tidalCover from '../../../assets/work/tidal/cover.jpg';
import tidal02 from '../../../assets/work/tidal/02.jpg';
import atlasCover from '../../../assets/work/atlas/cover.jpg';
import atlas02 from '../../../assets/work/atlas/02.jpg';
import nocturneCover from '../../../assets/work/nocturne/cover.jpg';
import nocturne02 from '../../../assets/work/nocturne/02.jpg';

export const projects: Project[] = [
  {
    slug: 'verdant',
    title: 'Verdant',
    year: '2025',
    client: 'Verdant Studio',
    role: 'Design & build',
    summary: 'A living identity for a botanical research studio.',
    intro:
      'Verdant study how cities breathe — canopy cover, soil health, the quiet infrastructure of green space. They needed a digital home as considered as the landscapes they measure.',
    tags: ['Identity', 'Editorial', 'WebGL'],
    disciplines: ['web', 'brand'],
    cover: verdantCover,
    gallery: [
      {
        src: verdant02,
        alt: 'Sunlight passing through the canopy of a dense green forest',
        caption: 'Field archive — Sintra, 2025',
      },
    ],
    featured: true,
    order: 1,
    palette: { bg: '#12544f', fg: '#e8eee5' },
    sections: [
      {
        heading: 'The brief',
        body: [
          'Verdant arrived with a name, a greenhouse full of research, and no way to show it. Their work was rigorous but invisible online — buried in PDFs, spreadsheets and academic language.',
          'The ask was simple to say and hard to do: make the science feel alive without simplifying it.',
        ],
      },
      {
        heading: 'The approach',
        body: [
          'We built the identity around a single idea — growth is legible. Every layout grows from a baseline grid, every image is indexed like a specimen, and the type scale widens as the archive deepens.',
          'A WebGL canopy responds to scroll and cursor, turning the homepage into a small, quiet ecosystem rather than a slideshow.',
        ],
      },
      {
        heading: 'The outcome',
        body: [
          'The site pairs an editorial archive with a living index of species, projects and field notes. Researchers can publish without touching code; visitors can wander without a map.',
          'Time on site tripled in the first quarter, and the studio now uses the same system for reports, exhibitions and print.',
        ],
      },
    ],
    stack: ['Astro', 'TypeScript', 'GSAP', 'Sanity', 'Cloudflare'],
    credits: [
      { role: 'Creative direction & build', name: 'Elias Vane' },
      { role: 'Client lead', name: 'Marta Reis' },
      { role: 'Photography', name: 'Verdant Field Team' },
    ],
    liveUrl: 'https://example.com',
  },
  {
    slug: 'tidal',
    title: 'Tidal',
    year: '2024',
    client: 'Tidal FM',
    role: 'Concept, design & build',
    summary: 'A generative listening room that turns coastal weather into sound.',
    intro:
      'Tidal FM broadcasts a single, endless composition. The site needed to feel like standing at the edge of the water — patient, a little unpredictable, and different every time you arrive.',
    tags: ['Generative', 'Audio', 'Data'],
    disciplines: ['web', 'motion', '3d'],
    cover: tidalCover,
    gallery: [
      {
        src: tidal02,
        alt: 'Turquoise ocean water meeting a pale shoreline',
        caption: 'Live buoy feed — Costa Vicentina, 2024',
      },
    ],
    featured: true,
    order: 2,
    palette: { bg: '#092328', fg: '#8bbb92' },
    sections: [
      {
        heading: 'The brief',
        body: [
          'Tidal wanted a website that could not be screenshotted. The music shifts with swell height, wind direction and tide, and the interface had to move with it.',
          'No playlists, no cards, no conventional player chrome. Just weather, sound and time.',
        ],
      },
      {
        heading: 'The approach',
        body: [
          'We mapped live buoy data to a small set of musical parameters — density, brightness, pulse — then built a WebGL surface that ripples in the same rhythm.',
          'The whole experience is one canvas and one transport control. The rest is typography, held still so the water can move.',
        ],
      },
      {
        heading: 'The outcome',
        body: [
          'Listeners stay for an average of eleven minutes. The piece was featured in two sound-art festivals and now runs as a permanent installation in the studio lobby.',
          'A reduced-motion mode replaces the canvas with a static tide chart, keeping the broadcast accessible without the spectacle.',
        ],
      },
    ],
    stack: ['Astro', 'Three.js', 'Web Audio API', 'GSAP', 'Vercel'],
    credits: [
      { role: 'Creative direction & build', name: 'Elias Vane' },
      { role: 'Sound design', name: 'Nuno Alves' },
      { role: 'Data', name: 'Instituto Hidrográfico' },
    ],
  },
  {
    slug: 'atlas',
    title: 'Atlas',
    year: '2024',
    client: 'Atlas Climate',
    role: 'Design system & front-end',
    summary: 'A design system for the people mapping a changing climate.',
    intro:
      'Atlas Climate turns satellite data into decisions for cities, insurers and growers. Their product had grown faster than its interface, and every team had invented its own buttons.',
    tags: ['Design system', 'Documentation', 'Accessibility'],
    disciplines: ['web'],
    cover: atlasCover,
    gallery: [
      {
        src: atlas02,
        alt: 'Angular glass facade of a contemporary building against a pale sky',
        caption: 'Model output — Lisbon, 2024',
      },
    ],
    featured: true,
    order: 3,
    palette: { bg: '#0c2c31', fg: '#e8eee5' },
    sections: [
      {
        heading: 'The brief',
        body: [
          'Four product squads, three brands and a decade of CSS. Atlas needed one system that could hold dense maps, long tables and a public-facing report without falling apart.',
          'It also needed to be adopted — not just published.',
        ],
      },
      {
        heading: 'The approach',
        body: [
          'We audited every screen, then reduced the interface to eleven primitives and one type ramp. Colour became semantic: risk, certainty, time.',
          'The documentation is written for engineers first, with live examples, keyboard tests and copy-paste tokens. Designers get Figma parity on every release.',
        ],
      },
      {
        heading: 'The outcome',
        body: [
          'Atlas shipped the system across four products in six months. Component duplication fell by two thirds, and the accessibility score moved from 71 to 99.',
          'The public report template now powers their annual climate outlook, used by more than forty cities.',
        ],
      },
    ],
    stack: ['Astro', 'React', 'TypeScript', 'Storybook', 'Figma'],
    credits: [
      { role: 'System design & front-end', name: 'Elias Vane' },
      { role: 'Product lead', name: 'Sofia Marques' },
      { role: 'Accessibility audit', name: 'Ines Duarte' },
    ],
  },
  {
    slug: 'nocturne',
    title: 'Nocturne',
    year: '2023',
    client: 'Nocturne Journal',
    role: 'Art direction & build',
    summary: 'An editorial platform for writing that asks you to slow down.',
    intro:
      'Nocturne publishes one long essay a week, always after dark. The old site was fast but forgettable — a blog theme doing a magazine’s job.',
    tags: ['Editorial', 'Art direction', 'Subscription'],
    disciplines: ['web', 'motion'],
    cover: nocturneCover,
    gallery: [
      {
        src: nocturne02,
        alt: 'Snow-covered mountains under a star-filled night sky',
        caption: 'Issue 014 — The long dark, 2023',
      },
    ],
    featured: true,
    order: 4,
    palette: { bg: '#092328', fg: '#8bbb92' },
    sections: [
      {
        heading: 'The brief',
        body: [
          'Nocturne wanted reading to feel like an event again. A single piece should have weight — a cover, a title sequence, room to breathe — without turning into a paywall maze.',
        ],
      },
      {
        heading: 'The approach',
        body: [
          'We designed each issue as a small publication: one cover image, one display line, one uninterrupted column. Motion is reserved for arrival and departure, never the middle of a sentence.',
          'A reading progress hairline replaces the usual chrome, and the subscribe prompt waits until the end.',
        ],
      },
      {
        heading: 'The outcome',
        body: [
          'Subscriptions doubled in the first three months. Average read time landed at fourteen minutes — the longest in the publication’s history.',
          'The system now supports audio editions and a quarterly print run from the same content source.',
        ],
      },
    ],
    stack: ['Astro', 'MDX', 'GSAP', 'Stripe', 'Netlify'],
    credits: [
      { role: 'Art direction & build', name: 'Elias Vane' },
      { role: 'Editor', name: 'Clara Nogueira' },
      { role: 'Photography', name: 'Various' },
    ],
  },
];
