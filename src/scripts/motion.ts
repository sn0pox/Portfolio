import { animate, inView, scroll } from 'motion';
import { createTimeline, stagger } from 'animejs';

const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const reduce = () => reduceQuery.matches;
const EASE = [0.16, 1, 0.3, 1] as const;

const cleanups: Array<() => void> = [];
let booted = false;

/* Hero name and supporting lines: anime.js timeline, server-rendered markup, no DOM rewrite. */
function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero || reduce()) return;

  const words = Array.from(hero.querySelectorAll<HTMLElement>('[data-hero-word]'));
  const fades = Array.from(hero.querySelectorAll<HTMLElement>('[data-hero-fade]'));
  if (!words.length) return;

  const tl = createTimeline({ defaults: { ease: 'outExpo' } });
  tl.add(
    words,
    {
      y: [22, 0],
      opacity: [0, 1],
      duration: 1000,
      delay: stagger(110, { start: 80 }),
    },
    0,
  );

  if (fades.length) {
    tl.add(
      fades,
      {
        opacity: [0, 1],
        y: [14, 0],
        duration: 760,
        delay: stagger(90, { start: 120 }),
      },
      240,
    );
  }

  cleanups.push(() => tl.pause());
}

/* Scroll reveals: motion.dev inView + animate, transform and opacity only. */
function initReveals() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!elements.length) return;

  const showAll = () => elements.forEach((element) => element.classList.add('is-in'));

  if (reduce() || !('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  elements.forEach((element) => {
    const delay = Math.min(420, Number(element.dataset.revealDelay ?? 0)) / 1000;
    let shown = false;

    try {
      const stop = inView(
        element,
        () => {
          if (shown) return;
          shown = true;
          try {
            animate(
              element,
              { opacity: [0, 1], y: [14, 0] },
              { duration: 0.68, delay, ease: EASE },
            ).finished.then(
              () => element.classList.add('is-in'),
              () => element.classList.add('is-in'),
            );
          } catch {
            element.classList.add('is-in');
          }
        },
        { amount: 0.1, margin: '0px 0px -4% 0px' },
      );
      cleanups.push(stop);
    } catch {
      element.classList.add('is-in');
    }
  });
}

/* Timeline rail: motion.dev scroll-linked scaleY. */
function initRoadmap() {
  const list = document.querySelector<HTMLElement>('[data-roadmap]');
  const fill = document.querySelector<HTMLElement>('[data-roadmap-fill]');
  if (!list || !fill || reduce()) return;

  try {
    const cancel = scroll(
      animate(fill, { scaleY: [0, 1] }, { ease: 'linear' }),
      { target: list, offset: ['start 82%', 'end 78%'] },
    );
    if (typeof cancel === 'function') cleanups.push(cancel);
  } catch {
    fill.style.transform = 'scaleY(1)';
  }
}

/* Work filters: toggle cards, then motion.dev fades the visible set in. */
function initFilters() {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-project]'));
  if (!buttons.length || !cards.length) return;

  const apply = (filter: string) => {
    buttons.forEach((button) => {
      const active = (button.dataset.filter ?? 'all') === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    cards.forEach((card) => {
      const disciplines = (card.dataset.disciplines ?? '').split(/\s+/);
      const show = filter === 'all' || disciplines.includes(filter);
      card.hidden = !show;
      if (show && !reduce()) {
        card.classList.add('is-in');
        animate(card, { opacity: [0, 1], y: [10, 0] }, { duration: 0.42, ease: EASE });
      }
    });
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => apply(button.dataset.filter ?? 'all'));
  });
}

function cleanup() {
  while (cleanups.length) {
    const stop = cleanups.pop();
    try {
      stop?.();
    } catch {
      /* noop */
    }
  }
}

function safe(init: () => void) {
  try {
    init();
  } catch {
    /* one failed effect must not stop the rest */
  }
}

function boot() {
  cleanup();
  safe(initHero);
  safe(initReveals);
  safe(initRoadmap);
  safe(initFilters);
}

function bootOnce() {
  if (booted) return;
  booted = true;
  document.documentElement.classList.add('motion-booted');
  boot();
}

document.addEventListener('astro:before-swap', () => {
  cleanup();
  booted = false;
});

document.addEventListener('astro:page-load', () => {
  booted = false;
  bootOnce();
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootOnce, { once: true });
} else {
  bootOnce();
}
