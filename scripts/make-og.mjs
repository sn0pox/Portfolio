import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:4321';
const OUT = 'public';

const fontBase = `${BASE}/node_modules/@fontsource`;

const projects = [
  { slug: 'verdant', title: 'Verdant', year: '2025', summary: 'A living identity for a botanical research studio.' },
  { slug: 'tidal', title: 'Tidal', year: '2025', summary: 'A generative archive of a coastline in motion.' },
  { slug: 'atlas', title: 'Atlas', year: '2024', summary: 'A design system for a maps and field-data platform.' },
  { slug: 'nocturne', title: 'Nocturne', year: '2023', summary: 'An editorial home for a late-night music label.' },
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
    background: #224248;
    color: #c3d5d5;
    font-family: 'Ovo', Georgia, serif;
    position: relative;
  }
  .eyebrow {
    display: flex; align-items: center; gap: 14px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase;
    color: #9dbbbe;
  }
  .eyebrow::before { content: ''; width: 40px; height: 1px; background: #44a1a4; }
  .display { font-family: 'Mea Culpa', cursive; font-weight: 400; line-height: 0.98; }
  .brand {
    position: absolute; top: 46px; left: 64px;
    display: flex; align-items: center; gap: 12px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; color: #f2efe6;
  }
  .mark {
    display: grid; place-items: center; width: 34px; height: 34px; border-radius: 999px;
    border: 1px solid rgba(195, 213, 213, 0.4); font-size: 11px; letter-spacing: 0.06em;
  }
  .footer {
    position: absolute; left: 64px; right: 64px; bottom: 40px;
    display: flex; justify-content: space-between; align-items: baseline;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase;
    color: rgba(195, 213, 213, 0.55);
  }
`;

function siteCard() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    ${fonts}${shared}
    .stage { position: absolute; inset: 0; }
    .aura {
      position: absolute; width: 760px; height: 760px; right: -150px; top: -70px; border-radius: 50%;
      background:
        radial-gradient(circle at 42% 38%, rgba(255, 154, 0, 0.55), transparent 30%),
        radial-gradient(circle at 58% 60%, rgba(68, 161, 164, 0.85), transparent 56%),
        radial-gradient(circle at 50% 50%, rgba(50, 94, 106, 0.95), transparent 74%);
      filter: blur(28px);
    }
    .rim {
      position: absolute; width: 700px; height: 700px; right: -120px; top: -40px; border-radius: 50%;
      border: 1px solid rgba(255, 154, 0, 0.2);
      filter: blur(1px);
    }
    .content { position: absolute; left: 64px; top: 170px; right: 300px; }
    .title { font-size: 150px; color: #f2efe6; margin: 24px 0 0; letter-spacing: 0.005em; }
    .title span { color: #ff9a00; }
    .lede { margin-top: 28px; font-size: 22px; line-height: 1.5; color: rgba(195, 213, 213, 0.86); max-width: 34ch; }
    .lede strong { color: #f2efe6; font-weight: 400; }
  </style></head><body>
    <div class="stage">
      <div class="aura"></div><div class="rim"></div>
      <div class="brand"><span class="mark">EV</span> Elias Vane</div>
      <div class="content">
        <div class="eyebrow">Creative developer — Lisbon, PT</div>
        <h1 class="title display">Elias <span>Vane</span></h1>
        <p class="lede"><strong>Interfaces with a pulse.</strong><br>Independent creative developer building expressive, motion-led interfaces from Lisbon.</p>
      </div>
      <div class="footer"><span>elias-vane.vercel.app</span><span>Portfolio / 2026</span></div>
    </div>
  </body></html>`;
}

function projectCard(project) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    ${fonts}${shared}
    .shot {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
      filter: grayscale(0.35) contrast(1.02) saturate(0.9);
      opacity: 0.82;
    }
    .scrim {
      position: absolute; inset: 0;
      background:
        linear-gradient(90deg, rgba(14, 30, 34, 0.94) 0%, rgba(14, 30, 34, 0.62) 46%, rgba(14, 30, 34, 0.16) 100%),
        linear-gradient(0deg, rgba(14, 30, 34, 0.88) 0%, transparent 55%),
        rgba(50, 94, 106, 0.22);
    }
    .content { position: absolute; left: 64px; bottom: 112px; right: 220px; }
    .title { font-size: 168px; color: #f2efe6; margin: 22px 0 0; }
    .summary { margin-top: 22px; font-size: 23px; line-height: 1.45; color: rgba(242, 239, 230, 0.82); max-width: 24ch; }
    .brand, .footer { z-index: 2; }
  </style></head><body>
    <img class="shot" src="${BASE}/src/assets/work/${project.slug}/cover.jpg" alt="">
    <div class="scrim"></div>
    <div class="brand"><span class="mark">EV</span> Elias Vane</div>
    <div class="content">
      <div class="eyebrow">${project.year} — Case study</div>
      <h1 class="title display">${project.title}</h1>
      <p class="summary">${project.summary}</p>
    </div>
    <div class="footer"><span>elias-vane.vercel.app</span><span>Selected work</span></div>
  </body></html>`;
}

async function shoot(html, file) {
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() =>
    Promise.all(
      Array.from(document.images).map((image) =>
        image.complete
          ? null
          : new Promise((resolve) => {
              image.onload = resolve;
              image.onerror = resolve;
            }),
      ),
    ),
  );
  await page.waitForTimeout(350);
  await page.evaluate(() => {
    document.querySelector('astro-dev-toolbar')?.remove();
  });
  await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
  console.log('wrote', file);
}

await shoot(siteCard(), `${OUT}/og.jpg`);
for (const project of projects) {
  await shoot(projectCard(project), `${OUT}/og/${project.slug}.jpg`);
}

await browser.close();
