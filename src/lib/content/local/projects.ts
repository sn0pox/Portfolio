import type { Project } from '../types';
import verdantCover from '../../../assets/work/verdant/cover.jpg';
import tidalCover from '../../../assets/work/tidal/cover.jpg';
import nocturneCover from '../../../assets/work/nocturne/cover.jpg';

export const projects: Project[] = [
  {
    slug: 'robotics-club',
    title: 'School Robotics Club',
    year: '2026',
    client: 'IISJed',
    role: 'Member',
    summary: 'Learning mechatronics basics by building small robots with the school club.',
    intro:
      'A hands-on club where we assemble simple robots, wire sensors, and write the code that makes them move. My first real taste of mechatronics.',
    tags: ['Robotics', 'Mechatronics', 'Arduino'],
    disciplines: ['web', '3d'],
    cover: verdantCover,
    gallery: [],
    featured: true,
    order: 1,
    palette: { bg: '#12544f', fg: '#e8eee5' },
    sections: [
      {
        heading: 'What I did',
        body: [
          'Helped assemble the chassis and wire up motors and sensors.',
          'Wrote basic Arduino sketches to control movement and read inputs.',
        ],
      },
      {
        heading: 'What I learned',
        body: [
          'How sensors and actuators work together.',
          'The patience of debugging hardware that refuses to move.',
        ],
      },
    ],
    stack: ['Arduino', 'Python', 'C++'],
    credits: [{ role: 'Student', name: 'Abhay Vinod' }],
  },
  {
    slug: 'science-fair',
    title: 'Science Fair Project',
    year: '2025',
    client: 'IISJed',
    role: 'Designer & builder',
    summary: 'A small science fair entry exploring motion and mechanics.',
    intro:
      'Built a working model for the annual science fair, documenting the build process and the physics behind it.',
    tags: ['Science', 'Physics', 'Model'],
    disciplines: ['web', 'motion'],
    cover: tidalCover,
    gallery: [],
    featured: true,
    order: 2,
    palette: { bg: '#092328', fg: '#8bbb92' },
    sections: [
      {
        heading: 'The build',
        body: [
          'Designed the model in Tinkercad and assembled it from scratch.',
          'Documented each step with photos and notes.',
        ],
      },
      {
        heading: 'The result',
        body: [
          'Presented at the school science fair and explained the mechanics to judges.',
          'Placed as a finalist in the junior category.',
        ],
      },
    ],
    stack: ['Tinkercad', 'Cardboard', 'Hot glue'],
    credits: [{ role: 'Student', name: 'Abhay Vinod' }],
  },
  {
    slug: 'portfolio',
    title: 'This Portfolio',
    year: '2026',
    client: 'Self',
    role: 'Design & build',
    summary: 'The website you are looking at right now.',
    intro:
      'A personal portfolio built with Astro, Tailwind, and Three.js. My first real web project — built to show what I make and where I want to go.',
    tags: ['Web', 'Astro', 'Portfolio'],
    disciplines: ['web'],
    cover: nocturneCover,
    gallery: [],
    featured: true,
    order: 3,
    palette: { bg: '#0b0b0c', fg: '#f2ede2' },
    sections: [
      {
        heading: 'The build',
        body: [
          'Written from scratch in Astro with a custom content layer.',
          'Deployed on Vercel and updated whenever I finish something new.',
        ],
      },
      {
        heading: 'Next',
        body: [
          'Add real project photos and code links as I build more.',
          'Keep it live through high school and beyond.',
        ],
      },
    ],
    stack: ['Astro', 'Tailwind CSS', 'Three.js', 'TypeScript'],
    credits: [{ role: 'Student', name: 'Abhay Vinod' }],
  },
];
