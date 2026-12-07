import type { SiteSettings } from '../types';

export const site: SiteSettings = {
  name: 'Elias Vane',
  firstName: 'Elias',
  role: 'Creative Developer',
  tagline: 'Interfaces with a pulse.',
  description:
    'Elias Vane is an independent creative developer in Lisbon building expressive, motion-led interfaces where typography, design and code meet.',
  email: 'hello@eliasvane.dev',
  location: 'Lisbon, Portugal',
  city: 'Lisbon',
  timezone: 'Europe/Lisbon',
  availability: 'Booking select projects — Q1 2027',
  url: 'https://elias-vane.vercel.app',
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  socials: [
    { label: 'Instagram', handle: '@eliasvane', href: 'https://instagram.com/eliasvane' },
    { label: 'GitHub', handle: '/eliasvane', href: 'https://github.com/eliasvane' },
    { label: 'Are.na', handle: '/elias-vane', href: 'https://are.na/elias-vane' },
    { label: 'LinkedIn', handle: '/in/eliasvane', href: 'https://linkedin.com/in/eliasvane' },
  ],
};
