import { chromium } from 'playwright-core';
import sharp from 'sharp';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:4321';

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 1 });

await page.goto(BASE, { waitUntil: 'load' });
await page.evaluate(() => {
  document.documentElement.innerHTML = `
    <head><style>
      html, body { margin: 0; padding: 0; background: transparent; overflow: hidden; }
      #mount { width: 1000px; height: 1000px; }
      canvas { display: block; }
    </style></head>
    <body><div id="mount"></div></body>
  `;
});

await page.evaluate(async () => {
  const mod = await import('/src/lib/three/blob.ts');
  mod.mountBlob(document.getElementById('mount'), { reduced: true });
});

await page.waitForTimeout(500);
await page.evaluate(() => document.querySelector('astro-dev-toolbar')?.remove());
await page.waitForTimeout(150);

const png = await page.locator('#mount').screenshot({ omitBackground: true });
await sharp(png).resize(1000, 1000).webp({ quality: 82 }).toFile('public/hero-blob.webp');

await browser.close();
console.log('wrote public/hero-blob.webp');
