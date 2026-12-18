import type { About } from '../types';
import portrait from '../../../assets/about/portrait.jpg';

export const about: About = {
  headline: 'A student building things with code.',
  intro:
    'I’m Abhay — a 10th grade student at IISJed in KSA, originally from India. I write code, tinker with hardware, and dream of building robots and rockets.',
  bio: [
    "I'm in 10th grade at IISJed, and most of my free time goes into learning to code and taking things apart to see how they work. I'm fascinated by anything that moves — robots, drones, spacecraft.",
    'Right now I’m picking up Python and Arduino, messing with small electronics projects, and building this portfolio from scratch. I want to study mechatronics or astronautical engineering after school.',
    'When I’m not at a screen, I’m usually reading about space, building LEGO Technic models, or watching rockets launch. Big dreams, small beginnings.',
  ],
  portrait,
  portraitAlt: 'Abhay Vinod — student and aspiring engineer',
  timeline: [
    {
      year: '2014',
      title: 'Started school',
      org: 'India',
      note: 'Early curiosity for how things work.',
    },
    {
      year: '2022',
      title: 'Joined IISJed',
      org: 'KSA',
      note: 'New school, new friends, new interests.',
    },
    {
      year: '2024',
      title: 'Started coding',
      org: 'Home',
      note: 'First Python scripts and Arduino sketches.',
    },
    {
      year: '2026',
      title: '10th grade',
      org: 'IISJed, KSA',
      note: 'Building this portfolio, dreaming of mechatronics.',
    },
  ],
  tools: ['Python', 'Arduino', 'HTML/CSS', 'JavaScript', 'Figma', 'Tinkercad'],
  recognition: [],
  stats: [
    { value: '10', label: 'Grade' },
    { value: '02', label: 'Years coding' },
    { value: '00', label: 'Rockets built (so far)' },
    { value: '01', label: 'Portfolio' },
  ],
};
