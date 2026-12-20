import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:4321';

await mkdir('shots', { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const issues = [];

async function capture(name, path, viewport, action, settle = 1400) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  page.on('console', (message) => {
    if (message.type() === 'error') issues.push(`[console] ${name}: ${message.text()}`);
  });
  page.on('pageerror', (error) => issues.push(`[pageerror] ${name}: ${error.message}`));
  page.on('requestfailed', (request) => {
    if (request.url().includes('favicon')) return;
    issues.push(`[request] ${name}: ${request.url()} — ${request.failure()?.errorText}`);
  });

  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const style = document.createElement('style');
      style.textContent = 'html{scroll-behavior:auto !important}';
      document.head.appendChild(style);
    });
  });

  await page.goto(`${BASE}${path}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(settle);

  if (action) await action(page);
  await page.waitForTimeout(settle);

  await page.screenshot({ path: `shots/${name}.png` });

  const meta = await page.evaluate(() => {
    const field = document.querySelector('[data-gallery]');
    const track = document.querySelector('[data-gallery-track]');
    const fieldRect = field?.getBoundingClientRect();
    const trackRect = track?.getBoundingClientRect();
    return {
      fonts: document.fonts.status,
      display: document.fonts.check('16px "Mea Culpa"'),
      serif: document.fonts.check('16px "Ovo"'),
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
      revealHidden: document.querySelectorAll('[data-reveal]:not(.is-in)').length,
      splitHidden: document.querySelectorAll('[data-split]:not(.is-in)').length,
      galleryFieldHeight: fieldRect ? Math.round(fieldRect.height) : null,
      galleryTrackHeight: trackRect ? Math.round(trackRect.height) : null,
    };
  });

  issues.push(`[meta] ${name}: ${JSON.stringify(meta)}`);
  await page.close();
}

const scrollTo = (selector, offset = 0) => async (page) => {
  await page.evaluate(
    ({ selector, offset }) => {
      const el = document.querySelector(selector);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - offset);
    },
    { selector, offset },
  );
};

await capture('home-desktop', '/', { width: 1440, height: 900 });
await capture('home-work', '/', { width: 1440, height: 900 }, scrollTo('#work'));
await capture('home-gallery', '/', { width: 1440, height: 900 }, scrollTo('#capabilities', 900));
await capture('home-gallery-mid', '/', { width: 1440, height: 900 }, async (page) => {
  await page.evaluate(() => {
    const el = document.querySelector('[data-gallery]');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 700);
  });
});
await capture('home-capabilities', '/', { width: 1440, height: 900 }, scrollTo('#capabilities'));
await capture('home-about', '/', { width: 1440, height: 900 }, scrollTo('#about'));
await capture('home-contact', '/', { width: 1440, height: 900 }, scrollTo('#contact'));

await capture('home-mobile', '/', { width: 390, height: 844 });
await capture('home-mobile-work', '/', { width: 390, height: 844 }, scrollTo('#work'));
await capture('home-mobile-gallery', '/', { width: 390, height: 844 }, scrollTo('[data-gallery]'));
await capture('home-footer', '/', { width: 1440, height: 900 }, async (page) => {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
});

await capture('work-desktop', '/work', { width: 1440, height: 900 });
await capture('work-mobile', '/work', { width: 390, height: 844 });
await capture('about-desktop', '/about', { width: 1440, height: 900 });
await capture('about-stats', '/about', { width: 1440, height: 900 }, scrollTo('.about-stats', 120), 2400);
await capture('about-roadmap', '/about', { width: 1440, height: 900 }, scrollTo('.roadmap'), 2400);
await capture('about-mobile', '/about', { width: 390, height: 844 });
await capture('contact-desktop', '/contact', { width: 1440, height: 900 });
await capture('contact-mobile', '/contact', { width: 390, height: 844 });
await capture('case-desktop', '/work/manus-ad-lunam', { width: 1440, height: 900 });
await capture('case-body', '/work/manus-ad-lunam', { width: 1440, height: 900 }, scrollTo('.case-body'));
await capture('case-mobile', '/work/manus-ad-lunam', { width: 390, height: 844 });
await capture('notfound', '/nope', { width: 1440, height: 900 });

await browser.close();

console.log(issues.join('\n'));
