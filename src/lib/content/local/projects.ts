import type { Project } from '../types';

export const projects: Project[] = [
  {
    slug: 'it-club',
    title: 'IT Club',
    year: '2025 to 2026',
    client: 'IISJed',
    role: 'Member and hardware specialist',
    summary:
      'Hardware specialist at the IISJed IT Club.',
    intro:
      'The school IT Club is where a lot of my projects start. As one of the club’s hardware specialists I help members wire, debug and build, from rovers and arcade games to Arduino starter kits.',
    tags: ['Club', 'Hardware', 'Community'],
    disciplines: ['hardware', 'software'],
    featured: true,
    order: 1,
    sections: [
      {
        heading: 'What I do',
        body: [
          'I’m a well-known member of the IT Club and one of its hardware specialists, the person people come to when something needs wiring, soldering or debugging.',
          'I build projects across hardware and software, some solo and some with a partner, and I help newer members get their first circuits working.',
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
    role: 'Design, hardware and software',
    summary:
      'A gesture-controlled lunar rover with radar and terrain mapping.',
    intro:
      'Manus Ad Lunam means “hand to the moon”: a gesture-controlled lunar rover with radar and a live terrain map.',
    tags: ['Robotics', 'ESP-NOW', 'Hand tracking'],
    disciplines: ['hardware', 'software', '3d'],
    featured: true,
    order: 2,
    sections: [
      {
        heading: 'The rover',
        body: [
          'An ESP32 rover driven over ESP-NOW, with an ultrasonic radar and MediaPipe hand tracking from a PC.',
        ],
      },
      {
        heading: 'The software',
        body: [
          'A PyQt control app, and a mobile app that turns distance readings into a terrain mesh.',
        ],
      },
      {
        heading: 'The terrain',
        body: [
          'A custom test track built to stress wheels, clearance and sensor readings.',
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
    role: 'Solo build',
    summary:
      'A Dynamic Island-style desktop app for Windows, my main solo build.',
    intro:
      'Ormyn is a Windows desktop app that puts a Dynamic Island-style panel on your screen. It mostly works today, and the roadmap is where it gets more interesting.',
    tags: ['Windows', 'Desktop app', 'Solo build'],
    disciplines: ['software'],
    featured: true,
    order: 3,
    sections: [
      {
        heading: 'What it does',
        body: [
          'A Dynamic Island-style floating widget for Windows, giving quick-glance information at the top of the desktop.',
          'It is my own project from start to finish, one of the few things I have built completely solo, and the one I am proudest of.',
        ],
      },
      {
        heading: 'In the works',
        body: [
          'An AI layer that can control the PC from a hotkey.',
          'Connecting to my phone running a Linux distro in Termux and using it as a PC monitoring screen.',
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
    role: 'Hardware and firmware',
    summary:
      'An MQTT pager that buzzes a friend and confirms delivery.',
    intro:
      'A tiny device with a simple purpose: ping a friend over an MQTT server to call them to play, and send a message back confirming the ping was received.',
    tags: ['MQTT', 'IoT', 'Arduino'],
    disciplines: ['hardware', 'software'],
    featured: true,
    order: 4,
    sections: [
      {
        heading: 'How it works',
        body: [
          'One device publishes a ping to an MQTT server. The other device subscribes, lights up or buzzes, and sends a received-message confirmation back to the sender.',
          'It is simple, but it taught me a lot about brokers, topics and making two tiny computers talk to each other.',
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
    client: 'GitHub and Instagram',
    role: 'Creator and instructor',
    summary:
      'A GitHub and Instagram series that teaches beginners with their Arduino kit, starting with B1_Blink_LED.',
    intro:
      'A growing set of GitHub repos paired with an Instagram page that teaches people to learn with their Arduino kit one project at a time. The first repo is B1_Blink_LED, the ceremonial first blink.',
    tags: ['Open source', 'Tutorials', 'Arduino'],
    disciplines: ['hardware', 'software'],
    featured: false,
    order: 5,
    sections: [
      {
        heading: 'The idea',
        body: [
          'Most people get an Arduino starter kit, blink one LED and stop. This series turns that kit into a guided path, with each repo holding one small project, the code and the notes to go with it.',
          'The series is paired with an Instagram page so beginners can follow along and post their own builds.',
        ],
      },
      {
        heading: 'The repos',
        body: [
          'B1_Blink_LED is the first step: making an LED blink, the way every maker starts.',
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
    summary: 'An Arduino-powered Flappy Bird game you can hold in your hand.',
    intro:
      'A tiny arcade cabinet running Flappy Bird on an Arduino, with a screen and a button to flap. Built for the fun of making a real game in hardware.',
    tags: ['Arduino', 'Arcade', 'Game'],
    disciplines: ['hardware', 'software'],
    featured: false,
    order: 6,
    sections: [
      {
        heading: 'The build',
        body: [
          'An Arduino driving a small display with the game loop written in C++: pipes, gravity, collision and a score.',
          'A single button is the only control. Tap to flap, try not to crash.',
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
      'A MediaPipe hand-tracking prototype that became the gesture controls for Manus Ad Lunam.',
    intro:
      'Before Manus Ad Lunam there was this: a hand tracker built with MediaPipe to learn how to read hand gestures from a webcam. That prototype became the rover’s gesture controls.',
    tags: ['MediaPipe', 'Python', 'Computer vision'],
    disciplines: ['software'],
    featured: false,
    order: 7,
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
    year: '2024 to 2026',
    client: 'School and personal',
    role: 'Build',
    summary:
      'Useless Password, Storage Sense, a list checker and a string checker: small builds worth keeping around.',
    intro:
      'A grab-bag of small projects, some from school and some from late-night curiosity. None of them are big, but they are where I learned to write code.',
    tags: ['Python', 'Experiments', 'School'],
    disciplines: ['software'],
    featured: false,
    order: 8,
    sections: [
      {
        heading: 'Useless Password',
        body: [
          'It takes in a password and does nothing with it. That is the whole app, a joke project that taught me input handling.',
        ],
      },
      {
        heading: 'Storage Sense',
        body: [
          'An app meant to alert you when your disk space drops under 10 percent. It is non-functional right now, but it is on the list to fix.',
        ],
      },
      {
        heading: 'School tools',
        body: [
          'A list checker and a string checker, two small school projects for practising logic and edge cases.',
        ],
      },
    ],
    stack: ['Python'],
    credits: [{ role: 'Build', name: 'Abhay Vinod' }],
  },
];
