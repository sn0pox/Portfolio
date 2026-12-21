import type { SiteSettings } from '../types';

export const site: SiteSettings = {
  name: 'Abhay Vinod',
  firstName: 'Abhay',
  codename: 'SnOpOx',
  role: '10th grade student at IISJed',
  tagline: 'Student in Jeddah. Builder of small robots and apps.',
  description:
    'Abhay Vinod is a 10th grade student at IISJed in Jeddah who builds robots, apps and hardware, and wants to study mechatronics.',
  email: 'abhay.ayilliath@gmail.com',
  location: 'Jeddah, Saudi Arabia',
  city: 'Jeddah',
  timezone: 'Asia/Riyadh',
  url: 'https://abhay-vinod.vercel.app',
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  socials: [
    { label: 'GitHub', handle: 'sn0pox', href: 'https://github.com/sn0pox' },
    { label: 'Instagram', handle: '@_sn0pox_', href: 'https://www.instagram.com/_sn0pox_/' },
  ],
};
