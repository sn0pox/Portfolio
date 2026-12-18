import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarsePointer = () => window.matchMedia('(pointer: coarse)').matches;

let lenis: Lenis | null = null;
let cleanups: Array<() => void> = [];
let lastBoot = 0;

function initSmoothScroll() {
  if (reduceMotion()) return;

  lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1,
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    lenis?.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  cleanups.push(() => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  });
}

function initHeader() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  cleanups.push(() => window.removeEventListener('scroll', onScroll));
}

function initReveals() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!elements.length) return;

  if (reduceMotion() || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        const delay = Number(element.dataset.revealDelay ?? 0);
        element.style.transitionDelay = `${delay}ms`;
        element.classList.add('is-in');
        observer.unobserve(element);
      });
    },
    { rootMargin: '0px 0px -5% 0px', threshold: 0.01 },
  );

  elements.forEach((element) => observer.observe(element));
  cleanups.push(() => observer.disconnect());
}

function initSplits() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-split]'));
  if (!elements.length) return;

  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add('is-in');
              observer.unobserve(entry.target);
            });
          },
          { rootMargin: '0px 0px -5% 0px', threshold: 0.01 },
        )
      : null;

  elements.forEach((element) => {
    if (!element.dataset.splitDone) {
      const text = (element.textContent ?? '').trim().replace(/\s+/g, ' ');
      if (!text) return;

      element.setAttribute('aria-label', text);
      element.textContent = '';

      const words = text.split(' ');
      words.forEach((word, index) => {
        const outer = document.createElement('span');
        outer.className = 'split-word';
        outer.setAttribute('aria-hidden', 'true');
        outer.style.setProperty('--i', String(index));

        const inner = document.createElement('span');
        inner.textContent = word;
        outer.appendChild(inner);
        element.appendChild(outer);

        if (index < words.length - 1) {
          element.appendChild(document.createTextNode(' '));
        }
      });

      element.dataset.splitDone = 'true';
    }

    if (reduceMotion() || !observer) {
      element.classList.add('is-in');
    } else {
      observer.observe(element);
    }
  });

  if (observer) cleanups.push(() => observer.disconnect());
}

function initMagnetic() {
  if (coarsePointer() || reduceMotion()) return;

  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));

  elements.forEach((element) => {
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      gsap.to(element, {
        x: x * 12,
        y: y * 10,
        duration: 0.5,
        ease: 'power3.out',
        overwrite: true,
      });
    };

    const onLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.4)',
        overwrite: true,
      });
    };

    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerleave', onLeave);

    cleanups.push(() => {
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(element);
      gsap.set(element, { clearProps: 'transform' });
    });
  });
}

function initCursor() {
  const root = document.querySelector<HTMLElement>('[data-cursor-root]');
  if (!root || coarsePointer()) return;

  const dot = root.querySelector<HTMLElement>('[data-cursor-dot]');
  const ring = root.querySelector<HTMLElement>('[data-cursor-ring]');
  const label = root.querySelector<HTMLElement>('[data-cursor-label]');
  if (!dot || !ring || !label) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let frame = 0;

  const onMove = (event: PointerEvent) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    root.classList.add('is-active');
  };

  const onLeave = () => root.classList.remove('is-active');

  const loop = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    frame = requestAnimationFrame(loop);
  };

  const onOver = (event: PointerEvent) => {
    const target =
      event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor]') : null;
    if (!target) return;
    root.classList.add('is-hover');
    label.textContent = target.dataset.cursorLabel ?? target.dataset.cursor ?? '';
  };

  const onOut = (event: PointerEvent) => {
    const related = event.relatedTarget;
    if (related instanceof Element && related.closest('[data-cursor]')) return;
    if (!(event.target instanceof Element) || !event.target.closest('[data-cursor]')) return;
    root.classList.remove('is-hover');
    label.textContent = '';
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('mouseleave', onLeave);
  document.addEventListener('pointerover', onOver);
  document.addEventListener('pointerout', onOut);
  frame = requestAnimationFrame(loop);

  cleanups.push(() => {
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('mouseleave', onLeave);
    document.removeEventListener('pointerover', onOver);
    document.removeEventListener('pointerout', onOut);
  });
}

function initGallery() {
  const section = document.querySelector<HTMLElement>('[data-gallery]');
  const track = section?.querySelector<HTMLElement>('[data-gallery-track]');
  if (!section || !track || reduceMotion()) return;

  const mm = gsap.matchMedia();

  mm.add('(min-width: 900px)', () => {
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 88);

    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance() + window.innerHeight * 0.4}`,
        pin: true,
        scrub: 0.9,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });
  });

  cleanups.push(() => mm.revert());
}

function initParallax() {
  if (reduceMotion() || coarsePointer()) return;

  const media = Array.from(
    document.querySelectorAll<HTMLElement>('.case-cover img, .case-figure-media img'),
  );

  media.forEach((image) => {
    const frame = image.closest<HTMLElement>('.duotone');
    if (!frame) return;

    gsap.fromTo(
      image,
      { yPercent: -4, scale: 1.1 },
      {
        yPercent: 4,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: frame,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      },
    );
  });
}

function initPinnedQuote() {
  if (reduceMotion() || coarsePointer()) return;

  const quote = document.querySelector<HTMLElement>('.about-quote');
  const text = quote?.querySelector<HTMLElement>('.about-quote-text');
  if (!quote || !text) return;

  const mm = gsap.matchMedia();

  mm.add('(min-width: 900px)', () => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: quote,
          start: 'top 15%',
          end: '+=35%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      })
      .fromTo(text, { scale: 0.95, opacity: 0.7 }, { scale: 1, opacity: 1, ease: 'none' });
  });

  cleanups.push(() => mm.revert());
}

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

      if (show) {
        card.classList.add('is-in');
        if (!reduceMotion()) {
          gsap.fromTo(
            card,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', overwrite: true },
          );
        }
      }
    });

    ScrollTrigger.refresh();
  };

  buttons.forEach((button) => {
    const handler = () => apply(button.dataset.filter ?? 'all');
    button.addEventListener('click', handler);
    cleanups.push(() => button.removeEventListener('click', handler));
  });
}

function initTime() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-local-time]'));
  if (!elements.length) return;

  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Riyadh',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const update = () => {
    const value = formatter.format(new Date());
    elements.forEach((element) => {
      element.textContent = `${element.dataset.city ?? 'KSA'} ${value}`;
    });
  };

  update();
  const interval = window.setInterval(update, 30_000);
  cleanups.push(() => window.clearInterval(interval));
}

function initAnchors() {
  if (!lenis) return;

  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));

  links.forEach((link) => {
    const handler = (event: MouseEvent) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      event.preventDefault();
      lenis?.scrollTo(target, { offset: -90, duration: 1.2 });
    };

    link.addEventListener('click', handler);
    cleanups.push(() => link.removeEventListener('click', handler));
  });
}

function destroy() {
  cleanups.forEach((cleanup) => {
    try {
      cleanup();
    } catch {
      /* noop */
    }
  });
  cleanups = [];
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

function boot() {
  const now = performance.now();
  if (now - lastBoot < 180) return;
  lastBoot = now;

  destroy();

  initSmoothScroll();
  initHeader();
  initReveals();
  initSplits();
  initMagnetic();
  initCursor();
  initGallery();
  initParallax();
  initPinnedQuote();
  initFilters();
  initTime();
  initAnchors();

  ScrollTrigger.refresh();
}

boot();

document.addEventListener('astro:page-load', boot);
document.addEventListener('astro:before-swap', destroy);

if ('fonts' in document) {
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
