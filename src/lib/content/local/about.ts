import type { About } from '../types';
import portrait from '../../../assets/about/portrait.jpg';

export const about: About = {
  headline: 'A student who builds things that move.',
  intro:
    'I’m Abhay — a 10th grade student at IISJed in KSA, originally from India. I’m a hardware specialist at my school IT Club, build robots and apps, and dream of mechatronics and astronautical engineering.',
  bio: [
    'I’m in 10th grade at IISJed, and most of my free time goes into building things — hardware, software, and the messy space in between. At the school IT Club I’m a well-known member and one of the hardware specialists, which mostly means I’m the one with a soldering iron and a multimeter nearby.',
    'My projects range from Manus Ad Lunam — a hand-gesture lunar rover with its own test terrain and PyQt control app — to an Arduino Flappy Bird arcade game, an MQTT pager and a series of GitHub repos teaching beginners to use their Arduino kit. My highlight is Ormyn, a Windows Dynamic Island-style app I’m building solo — with plans for AI control and a Termux phone monitor.',
    'Outside electronics and computers, I enter as many maths, science and critical-thinking competitions as I can — like the NOF Olympiad and local school events. I also speak in debates and speeches at school competitions, sing in my school music club, cook for my family regularly, and I’m an up-and-coming hobby photographer and editor.',
    'Right now I’m also writing an article for ThePrint about how people talk to AI when they’re struggling emotionally — choosing it over other people or a therapist because they fear being judged.',
  ],
  portrait,
  portraitAlt: 'Abhay Vinod — student, builder and aspiring engineer',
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
      year: '2025',
      title: 'IT Club — hardware specialist',
      org: 'IISJed',
      note: 'Rovers, arcades, pagers and a lot of wiring.',
    },
    {
      year: '2026',
      title: '10th grade',
      org: 'IISJed, KSA',
      note: 'Building Ormyn, the Arduino kit series and this portfolio.',
    },
  ],
  tools: [
    'Python',
    'PyQt',
    'MediaPipe',
    'Arduino',
    'ESP32',
    'ESP-NOW',
    'MQTT',
    'GitHub',
    'HTML/CSS',
    'JavaScript',
    'Figma',
    'Tinkercad',
  ],
  recognition: [
    'NOF Olympiad — participant',
    'School debates & speeches — competitor',
    'Local maths, science & critical-thinking competitions',
    'ThePrint — article in progress',
    'School Music Club — vocalist',
    'Hobby photographer & editor',
  ],
  stats: [
    { value: '10', label: 'Grade' },
    { value: '10+', label: 'Projects built' },
    { value: '01', label: 'IT Club hardware specialist' },
    { value: '02', label: 'Years coding' },
  ],
};
