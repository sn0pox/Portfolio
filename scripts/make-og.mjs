import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:4321';
const OUT = 'public';

const fontBase = `${BASE}/node_modules/@fontsource`;

const projects = [
  { slug: 'it-club', title: 'IT Club', year: '2025 to 2026', summary: 'Hardware specialist at the IISJed IT Club: rovers, arcade games and starter kits.' },
  { slug: 'manus-ad-lunam', title: 'Manus Ad Lunam', subtitle: 'hand to the moon', year: '2025', summary: 'A gesture-controlled lunar rover with radar and a live terrain map.' },
  { slug: 'ormyn', title: 'Ormyn', year: '2026', summary: 'A Dynamic Island-style desktop app for Windows, built solo.' },
  { slug: 'pinger', title: 'Pinger', year: '2025', summary: 'An MQTT pager that buzzes a friend to come play and confirms delivery.' },
  { slug: 'arduino-kit-series', title: 'Arduino Kit Series', year: '2026', summary: 'A GitHub and Instagram series that teaches beginners with their Arduino kit.' },
  { slug: 'flappy-bird', title: 'Flappy Bird Arcade', year: '2025', summary: 'An Arduino-powered Flappy Bird arcade game you can hold in your hand.' },
  { slug: 'handtracker', title: 'Handtracker', year: '2025', summary: 'A MediaPipe hand-tracking prototype that became the rover gesture controls.' },
  { slug: 'small-experiments', title: 'Small Experiments', year: '2024 to 2026', summary: 'Useless Password, Storage Sense and small school tools.' },
];

await mkdir(`${OUT}/og`, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

const fonts = `
  @font-face {
    font-family: 'Mea Culpa';
    font-style: normal;
    font-weight: 400;
    src: url('${fontBase}/mea-culpa/files/mea-culpa-latin-400-normal.woff2') format('woff2');
  }
  @font-face {
    font-family: 'Ovo';
    font-style: normal;
    font-weight: 400;
    src: url('${fontBase}/ovo/files/ovo-latin-400-normal.woff2') format('woff2');
  }
  @font-face {
    font-family: 'IBM Plex Mono';
    font-style: normal;
    font-weight: 400;
    src: url('${fontBase}/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2') format('woff2');
  }
`;

const shared = `
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  body {
    background: #0d0909;
    color: #d9d2c4;
    font-family: 'Ovo', Georgia, serif;
    position: relative;
  }
  .eyebrow {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 15px;
    color: #b5ad9f;
  }
  .brand {
    position: absolute; top: 44px; left: 64px; right: 64px;
    display: flex; justify-content: space-between; align-items: baseline;
    font-size: 20px; color: #f3ecde;
  }
  .brand-code { font-family: 'IBM Plex Mono', monospace; font-size: 14px; color: #b5ad9f; }
  .footer {
    position: absolute; left: 64px; right: 64px; bottom: 40px;
    display: flex; justify-content: space-between; align-items: baseline;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 14px; color: #b5ad9f;
  }
`;

function siteCard() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    ${fonts}${shared}
    .content { position: absolute; left: 64px; top: 170px; right: 64px; }
    .title { font-size: 150px; line-height: 0.98; color: #f3ecde; margin: 14px 0 0; letter-spacing: -0.02em; }
    .title span { font-family: 'Mea Culpa', cursive; color: #e5484d; }
    .lede { margin-top: 24px; font-size: 26px; line-height: 1.45; color: #d9d2c4; max-width: 30ch; }
  </style></head><body>
    <div class="brand"><span>Abhay Vinod</span><span class="brand-code">SnOpOx</span></div>
    <div class="content">
      <div class="eyebrow">Student in Jeddah. Builder of small robots and apps.</div>
      <h1 class="title">Abhay <span>Vinod</span></h1>
      <p class="lede">Robots, apps and hardware, made and documented one project at a time.</p>
    </div>
    <div class="footer"><span>abhay-vinod.vercel.app</span><span>Portfolio</span></div>
  </body></html>`;
}

function projectCard(project) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    ${fonts}${shared}
    .content { position: absolute; left: 64px; bottom: 108px; right: 64px; }
    .title { font-size: ${project.title.length > 12 ? 104 : 148}px; line-height: 0.98; color: #f3ecde; margin: 14px 0 0; letter-spacing: -0.02em; }
    .subtitle { margin-top: 10px; font-size: 24px; color: #e5484d; }
    .summary { margin-top: 20px; font-size: 24px; line-height: 1.45; color: #d9d2c4; max-width: 30ch; }
  </style></head><body>
    <div class="brand"><span>Abhay Vinod</span><span class="brand-code">SnOpOx</span></div>
    <div class="content">
      <div class="eyebrow">${project.year}</div>
      <h1 class="title">${project.title}</h1>
      ${project.subtitle ? `<div class="subtitle">${project.subtitle}</div>` : ''}
      <p class="summary">${project.summary}</p>
    </div>
    <div class="footer"><span>abhay-vinod.vercel.app</span><span>Work</span></div>
  </body></html>`;
}

async function shoot(html, file) {
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
  console.log('wrote', file);
}

await shoot(siteCard(), `${OUT}/og.jpg`);
for (const project of projects) {
  await shoot(projectCard(project), `${OUT}/og/${project.slug}.jpg`);
}

await browser.close();
