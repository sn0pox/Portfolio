import type { Project } from '../types';
import verdantCover from '../../../assets/work/verdant/cover.jpg';
import tidalCover from '../../../assets/work/tidal/cover.jpg';
import atlasCover from '../../../assets/work/atlas/cover.jpg';
import nocturneCover from '../../../assets/work/nocturne/cover.jpg';

export const projects: Project[] = [
  {
    slug: 'it-club',
    title: 'IT Club',
    year: '2025 — 2026',
    client: 'IISJed',
    role: 'Well-known member & hardware specialist',
    summary:
      'Hardware specialist at the school IT Club — building robots, gadgets and tools with the team.',
    intro:
      'The school IT Club is where a lot of my projects start. As one of the club’s hardware specialists, I help members wire, debug and build — from rovers to arcade games to Arduino starter kits.',
    tags: ['Club', 'Hardware', 'Community'],
    disciplines: ['hardware', 'software'],
    cover: verdantCover,
    gallery: [],
    featured: true,
    order: 1,
    palette: { bg: '#12544f', fg: '#e8eee5' },
    sections: [
      {
        heading: 'What I do',
        body: [
          'I’m a well-known member of the IT Club and one of the club’s hardware specialists — the person people come to when something needs wiring, soldering or debugging.',
          'I build projects across hardware, software and everything in between, some solo and some with a partner, and I help newer members get their first circuits working.',
        ],
      },
      {
        heading: 'Projects from the club',
        body: [
          'Manus Ad Lunam, a hand-gesture-controlled lunar rover with a custom test terrain, an ultrasonic radar and a PyQt control app.',
          'An Arduino Flappy Bird arcade game, an MQTT pager to call friends to play, and an Arduino learning series on GitHub and Instagram.',
        ],
      },
    ],
    stack: ['Arduino', 'ESP32', 'Python', 'PyQt', 'MQTT', 'MediaPipe'],
    credits: [{ role: 'Hardware specialist', name: 'Abhay Vinod' }],
  },
  {
    slug: 'manus-ad-lunam',
    title: 'Manus Ad Lunam',
    subtitle: 'hand to the moon',
    year: '2025',
    client: 'IT Club',
    role: 'Design, hardware & software',
    summary:
      'A hand-gesture-controlled lunar rover with ultrasonic radar, terrain mapping and a custom test terrain.',
    intro:
      'Manus Ad Lunam — “hand to the moon” — is a lunar rover built at the IT Club: it moves with hand gestures, scans its surroundings with an ultrasonic sensor radar, and feeds a mesh terrain-mapping mobile app. I also built the specialized terrain it drives on.',
    tags: ['Robotics', 'ESP-NOW', 'Hand tracking'],
    disciplines: ['hardware', 'software', '3d'],
    cover: tidalCover,
    gallery: [],
    featured: true,
    order: 2,
    palette: { bg: '#092328', fg: '#8bbb92' },
    sections: [
      {
        heading: 'The rover',
        body: [
          'A small rover driven over ESP-NOW from a PC, with an ultrasonic sensor acting as a radar that reads distance and maps the world around it.',
          'It moves with hand gestures — tracked with MediaPipe and sent wirelessly to the rover over ESP-NOW.',
        ],
      },
      {
        heading: 'The software',
        body: [
          'A specialized control app in Python using PyQt for driving the rover and watching its sensor readings.',
          'A companion mobile app that renders a mesh terrain map from the rover’s distance data.',
        ],
      },
      {
        heading: 'The terrain',
        body: [
          'I built a specialized test terrain made for the rover — designed to stress its wheels, clearance and sensor readings while driving.',
        ],
      },
    ],
    stack: ['ESP32', 'ESP-NOW', 'Python', 'PyQt', 'MediaPipe', 'Arduino'],
    credits: [{ role: 'Build', name: 'Abhay Vinod' }],
  },
  {
    slug: 'ormyn',
    title: 'Ormyn',
    year: '2026',
    client: 'Self',
    role: 'Solo project — design & build',
    summary:
      'A Windows Dynamic Island-style app — my main solo build — with AI and phone monitoring in the works.',
    intro:
      'Ormyn is my highlight project: a Windows desktop app that puts a Dynamic Island-style panel on your screen. It works for the most part right now, and the roadmap is where it gets fun.',
    tags: ['Windows', 'Desktop app', 'Highlight'],
    disciplines: ['software'],
    cover: nocturneCover,
    gallery: [],
    featured: true,
    order: 3,
    palette: { bg: '#0b0b0c', fg: '#f2ede2' },
    sections: [
      {
        heading: 'What it does',
        body: [
          'A Dynamic Island-style floating widget for Windows, giving you quick-glance information at the top of the desktop.',
          'It’s my own project from start to finish — one of the few things I’ve built completely solo, and the one I’m proudest of. Most of it works already.',
        ],
      },
      {
        heading: 'In the works',
        body: [
          'An AI layer that can control the PC from a hotkey.',
          'Connecting to my phone running a Linux distro in Termux, and using it as a PC monitoring screen.',
        ],
      },
    ],
    stack: ['Windows', 'Desktop app'],
    credits: [{ role: 'Solo build', name: 'Abhay Vinod' }],
  },
  {
    slug: 'pinger',
    title: 'Pinger',
    year: '2025',
    client: 'Personal project',
    role: 'Hardware & firmware',
    summary:
      'An MQTT pager that buzzes a friend to come play — and sends a confirmation when they get it.',
    intro:
      'A tiny device with a big purpose: ping a friend over an MQTT server to call them to play, and send a message back confirming the ping was received.',
    tags: ['MQTT', 'IoT', 'Arduino'],
    disciplines: ['hardware', 'software'],
    cover: atlasCover,
    gallery: [],
    featured: true,
    order: 4,
    palette: { bg: '#0c2c31', fg: '#e8eee5' },
    sections: [
      {
        heading: 'How it works',
        body: [
          'One device publishes a ping to an MQTT server; the other device subscribes, lights up or buzzes, and sends a received-message confirmation back to the sender.',
          'Simple, but it taught me a lot about brokers, topics and making two tiny computers talk to each other.',
        ],
      },
    ],
    stack: ['Arduino', 'MQTT', 'ESP32'],
    credits: [{ role: 'Build', name: 'Abhay Vinod' }],
  },
  {
    slug: 'arduino-kit-series',
    title: 'Arduino Kit Series',
    year: '2026',
    client: 'GitHub + Instagram',
    role: 'Creator & instructor',
    summary:
      'A GitHub and Instagram series teaching beginners to learn with their Arduino kit — starting with B1_Blink_LED.',
    intro:
      'A growing set of GitHub repos paired with an Instagram page, teaching people how to learn with their Arduino kit one project at a time. The first repo is B1_Blink_LED — the ceremonial first-ever blink LED project.',
    tags: ['Open source', 'Tutorials', 'Arduino'],
    disciplines: ['hardware', 'software'],
    cover: verdantCover,
    gallery: [],
    featured: false,
    order: 5,
    palette: { bg: '#12544f', fg: '#e8eee5' },
    sections: [
      {
        heading: 'The idea',
        body: [
          'Most people get an Arduino starter kit, blink one LED and stop. This series turns that kit into a guided path — each repo is one small project with the code and notes to go with it.',
          'The series is paired with an Instagram page so beginners can follow along and post their own builds.',
        ],
      },
      {
        heading: 'The repos',
        body: [
          'B1_Blink_LED — the first step: making an LED blink, the way every maker starts.',
          'More repos are on the way, following the same numbered format.',
        ],
      },
    ],
    stack: ['Arduino', 'GitHub', 'Instagram'],
    credits: [{ role: 'Creator', name: 'Abhay Vinod' }],
  },
  {
    slug: 'flappy-bird',
    title: 'Flappy Bird Arcade',
    year: '2025',
    client: 'Personal project',
    role: 'Build',
    summary: 'An Arduino-powered Flappy Bird arcade game you can hold in your hand.',
    intro:
      'A tiny arcade cabinet running Flappy Bird on an Arduino, with a screen and a button to flap. Built for the fun of making a real game in hardware.',
    tags: ['Arduino', 'Arcade', 'Game'],
    disciplines: ['hardware', 'software'],
    cover: tidalCover,
    gallery: [],
    featured: false,
    order: 6,
    palette: { bg: '#092328', fg: '#8bbb92' },
    sections: [
      {
        heading: 'The build',
        body: [
          'An Arduino driving a small display with the game loop written in C++ — pipes, gravity, collision and a score.',
          'A single button is the only control: tap to flap, try not to crash.',
        ],
      },
    ],
    stack: ['Arduino', 'C++'],
    credits: [{ role: 'Build', name: 'Abhay Vinod' }],
  },
  {
    slug: 'handtracker',
    title: 'Handtracker',
    year: '2025',
    client: 'Personal project',
    role: 'Build',
    summary:
      'A MediaPipe hand-tracking prototype — the learning project that grew into Manus Ad Lunam.',
    intro:
      'Before Manus Ad Lunam there was this: a hand tracker built with MediaPipe to learn how to read hand gestures from a webcam. That prototype became the rover’s gesture controls.',
    tags: ['MediaPipe', 'Python', 'Computer vision'],
    disciplines: ['software'],
    cover: nocturneCover,
    gallery: [],
    featured: false,
    order: 7,
    palette: { bg: '#0b0b0c', fg: '#f2ede2' },
    sections: [
      {
        heading: 'The build',
        body: [
          'A Python script using MediaPipe to track hand landmarks in real time and turn them into gesture commands.',
          'It started as a way to learn computer vision, then became the control layer for Manus Ad Lunam.',
        ],
      },
    ],
    stack: ['Python', 'MediaPipe'],
    credits: [{ role: 'Build', name: 'Abhay Vinod' }],
  },
  {
    slug: 'small-experiments',
    title: 'Small Experiments',
    year: '2024 — 2026',
    client: 'School & personal',
    role: 'Build',
    summary:
      'Useless Password, Storage Sense, list checker and string checker — small builds worth keeping around.',
    intro:
      'A grab-bag of small projects: some from school, some from late-night curiosity. None of them are big, but they’re where I learned to write code.',
    tags: ['Python', 'Experiments', 'School'],
    disciplines: ['software'],
    cover: atlasCover,
    gallery: [],
    featured: false,
    order: 8,
    palette: { bg: '#0c2c31', fg: '#e8eee5' },
    sections: [
      {
        heading: 'Useless Password',
        body: [
          'It takes in a password and does nothing with it. That’s the whole app — a joke project that taught me input handling.',
        ],
      },
      {
        heading: 'Storage Sense',
        body: [
          'An app meant to alert you when your disk space drops under 10%. It’s non-functional right now, but it’s on the list to fix.',
        ],
      },
      {
        heading: 'School tools',
        body: [
          'A list checker and a string checker — small school projects for practising logic and edge cases.',
        ],
      },
    ],
    stack: ['Python'],
    credits: [{ role: 'Build', name: 'Abhay Vinod' }],
  },
];
