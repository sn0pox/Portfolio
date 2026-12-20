import type { SiteSettings } from '../types';

export const site: SiteSettings = {
  name: 'Abhay Vinod',
  firstName: 'Abhay',
  role: '10th Grade Student • Aspiring Mechatronics & Astronautical Engineer',
  tagline: 'life to code',
  description:
    'Abhay Vinod is a 10th grade student at IISJed in KSA, originally from India. He is a hardware specialist at his school IT Club, builds robots and apps, and dreams of mechatronics and astronautical engineering.',
  email: 'abhay.ayilliath@gmail.com',
  location: 'KSA (from India)',
  city: 'KSA',
  timezone: 'Asia/Riyadh',
  availability: 'Not available for hire — student projects only',
  url: 'https://abhay-vinod.vercel.app',
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  socials: [
    { label: 'GitHub', handle: '/abhayvinod', href: 'https://github.com/abhayvinod' },
    { label: 'Instagram', handle: '@abhay.vinod', href: 'https://instagram.com/abhay.vinod' },
    { label: 'LinkedIn', handle: '/in/abhayvinod', href: 'https://linkedin.com/in/abhayvinod' },
  ],
};
