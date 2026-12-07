import { chromium } from 'playwright-core';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.BASE ?? 'http://localhost:4321';

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const report = [];
const errors = [];

const record = (name, data) => report.push({ name, ...data });

// 1 — ClientRouter navigation and single hero canvas across swaps
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[nav console] ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`[nav pageerror] ${e.message}`));

  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelectorAll('canvas.blob-canvas').length > 0, null, {
    timeout: 15000,
  });

  const home = await page.evaluate(() => ({
    canvases: document.querySelectorAll('canvas.blob-canvas').length,
    mounts: document.querySelectorAll('[data-blob-mount]').length,
    visuals: document.querySelectorAll('.hero-visual').length,
  }));

  await page.click('a.nav-link[href="/work"]');
  await page.waitForURL('**/work');
  await page.waitForSelector('h1');
  await page.waitForTimeout(700);

  const work = await page.evaluate(() => ({
    canvases: document.querySelectorAll('canvas.blob-canvas').length,
    mounts: document.querySelectorAll('[data-blob-mount]').length,
    url: location.pathname,
    title: document.title,
  }));

  await page.click('a.nav-brand');
  await page.waitForURL(`${BASE}/`);
  await page.waitForFunction(() => document.querySelectorAll('canvas.blob-canvas').length > 0, null, {
    timeout: 15000,
  });
  await page.waitForTimeout(1500);

  const homeAgain = await page.evaluate(() => ({
    canvases: document.querySelectorAll('canvas.blob-canvas').length,
    mounts: document.querySelectorAll('[data-blob-mount]').length,
    visuals: document.querySelectorAll('.hero-visual').length,
    url: location.pathname,
  }));

  await page.click('a.nav-link[href="/about"]');
  await page.waitForURL('**/about');
  await page.waitForTimeout(500);
  const about = await page.evaluate(() => ({
    canvases: document.querySelectorAll('canvas.blob-canvas').length,
    url: location.pathname,
  }));

  record('client-router', { home, work, homeAgain, about });
  await context.close();
}

// 2 — reduced motion: reveals visible immediately, no Lenis, static hero frame
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`[reduced pageerror] ${e.message}`));

  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page
    .waitForFunction(() => document.querySelectorAll('canvas.blob-canvas').length > 0, null, {
      timeout: 10000,
    })
    .catch(() => {});
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'shots/qa-reduced-hero.png' });

  const state = await page.evaluate(() => {
    const firstWord = document.querySelector('.split-word > span');
    const canvas = document.querySelector('canvas.blob-canvas');
    return {
      revealHidden: document.querySelectorAll('[data-reveal]:not(.is-in)').length,
      splitHidden: document.querySelectorAll('[data-split]:not(.is-in)').length,
      wordOpacity: firstWord ? getComputedStyle(firstWord).opacity : null,
      lenis: document.documentElement.className.includes('lenis'),
      canvas: Boolean(canvas),
      canvasSize: canvas ? `${canvas.width}x${canvas.height}` : null,
    };
  });

  record('reduced-motion', state);
  await context.close();
}

// 3 — no WebGL: poster fallback, no canvas
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
      return original.call(this, type, ...args);
    };
  });
  page.on('pageerror', (e) => errors.push(`[nowebgl pageerror] ${e.message}`));

  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await page.waitForTimeout(2500);

  const state = await page.evaluate(() => {
    const poster = document.querySelector('.hero-poster');
    const style = poster ? getComputedStyle(poster) : null;
    return {
      canvases: document.querySelectorAll('canvas.blob-canvas').length,
      posterOpacity: style?.opacity ?? null,
      posterFilter: style?.filter ?? null,
      posterLoaded: style?.backgroundImage ?? null,
    };
  });

  record('no-webgl', state);
  await context.close();
}

// 4 — mobile viewport: no WebGL mount, poster shown
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await page.waitForTimeout(2000);

  const state = await page.evaluate(() => {
    const poster = document.querySelector('.hero-poster');
    return {
      canvases: document.querySelectorAll('canvas.blob-canvas').length,
      posterOpacity: poster ? getComputedStyle(poster).opacity : null,
    };
  });

  record('mobile-hero', state);
  await context.close();
}

// 5 — keyboard focus: first stops are skip link, brand, nav links; outline visible
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await page.waitForTimeout(1200);

  const stops = [];
  for (let i = 0; i < 8; i += 1) {
    await page.keyboard.press('Tab');
    stops.push(
      await page.evaluate(() => {
        const el = document.activeElement;
        if (!el) return null;
        const style = getComputedStyle(el);
        return {
          tag: el.tagName.toLowerCase(),
          text: (el.textContent ?? '').trim().slice(0, 28),
          href: el.getAttribute('href'),
          outlineWidth: style.outlineWidth,
          outlineStyle: style.outlineStyle,
        };
      }),
    );
  }

  record('keyboard-focus', { stops });
  await context.close();
}

await browser.close();

for (const item of report) {
  console.log(`[qa] ${item.name}: ${JSON.stringify(item, null, 0)}`);
}
console.log(errors.length ? errors.join('\n') : '[qa] no console/page errors');
