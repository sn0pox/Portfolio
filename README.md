# Abhay Vinod — Portfolio

An editorial portfolio for a creative developer: calligraphic display type, an ink-and-bone palette
with a signal-red accent, and a liquid ember blob rendered in WebGL. Built with Astro, shipped as
static HTML.

The site is a complete, production-shaped shell with placeholder content. Swap the content
modules, the name, and the links, and it is ready for a real person.

## Stack

- **Astro 7** — static output, file-based routing, React islands for counters and the roadmap
- **TypeScript** (strict) — typed content models validated with Zod in development
- **Tailwind v4** via `@tailwindcss/vite` plus a hand-written token layer in `src/styles/global.css`
- **anime.js** — odometer digit rolls for the stats and roadmap years
- **Motion (motion.dev)** — scroll-linked roadmap rail progress, in-view triggers and hover springs
- **GSAP + ScrollTrigger** — reveals, split text, pinned gallery
- **Lenis** — smooth scrolling (disabled under `prefers-reduced-motion`)
- **Three.js** — the hero blob, lazily imported so text pages ship no WebGL code
- **Fonts** — Mea Culpa (display) and Ovo (body), self-hosted through Fontsource at weight 400

## Requirements

- Node.js 20.3+ (developed on Node 26)
- npm 10+

## Getting started

```bash
npm install
npm run dev -- --port 4321
```

Open http://localhost:4321.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Astro dev server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `node scripts/visual-check.mjs` | Capture screenshots of every page/breakpoint into `shots/` (needs dev server + local Chrome) |
| `node scripts/qa-check.mjs` | Automated checks: client-side routing, reduced motion, no-WebGL fallback, keyboard focus |
| `node scripts/make-og.mjs` | Regenerate `public/og.jpg` and `public/og/*.jpg` (needs dev server) |
| `node scripts/make-blob-poster.mjs` | Regenerate the static hero poster `public/hero-blob.webp` (needs dev server) |

The screenshot scripts use `playwright-core` with your locally installed Chrome. Adjust the
`CHROME` constant at the top of each script if Chrome lives elsewhere.

## Project structure

```
src/
  assets/            Project, gallery and portrait images (optimised by Astro)
  components/        Nav, Hero, HeroVisual, Odometer, Stats, Roadmap, FieldNotes, ContactCta, Footer, ...
  layouts/           BaseLayout (head, metadata, ClientRouter, skip link)
  lib/
    content/         ContentRepository boundary
      types.ts       Content model types
      schema.ts      Zod schemas
      repository.ts  The interface every adapter implements
      index.ts       Active adapter switch
      local/         Typed local content (edit these)
      adapters/      local adapter; add sanity.ts alongside it
    three/blob.ts    Hero WebGL scene (shader, camera, lifecycle)
  pages/             /, /work, /work/[slug], /about, /contact, 404
  scripts/motion.ts  Lenis, reveals, splits, gallery pin, filters, local time
  styles/global.css  Design tokens, primitives, reveal/duotone CSS
public/              favicon, hero poster, OG cards, robots.txt
scripts/             Visual QA, automated QA, OG + poster generation
```

## Editing content

All copy lives in `src/lib/content/local/`:

- `site.ts` — name, role, tagline, email, location, availability, navigation, social links
- `projects.ts` — eight project records (slug, title, year, disciplines, summary, credits, images)
- `about.ts` — biography, timeline, capabilities
- `gallery.ts` — field-notes gallery items

Pages and components only talk to `ContentRepository` (`src/lib/content/repository.ts`), never to
the local modules directly. In development, the local adapter parses every record with Zod
(`src/lib/content/schema.ts`), so a malformed record fails loudly instead of rendering oddly.

Images live in `src/assets/` and are imported by the content modules, so Astro optimises and
fingerprints them at build time. Add a file, import it at the top of the relevant module, and
reference the import in the record.

### Swapping in a CMS

1. Create `src/lib/content/adapters/sanity.ts` exporting an object that implements
   `ContentRepository`.
2. Change one line in `src/lib/content/index.ts`:

   ```ts
   import { sanityRepository } from './adapters/sanity';
   export const content: ContentRepository = sanityRepository;
   ```

3. No page or component changes are required. The repository methods are async already, so the
   adapter can fetch from Sanity, a database, or an API.

## Design system

Tokens are defined once in `src/styles/global.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--color-ink` | `#070708` | Deepest background, text on accent |
| `--color-slate` | `#0B0B0C` | Page background |
| `--color-graphite` | `#151517` | Panels, depth |
| `--color-panel` | `#1D1D20` | Raised surfaces |
| `--color-accent` | `#E5484D` | Accent, links, CTA panel |
| `--color-accent-soft` | `#FF7A7A` | Highlights on ink |
| `--color-accent-ink` | `#8C1C22` | Accent type on bone paper |
| `--color-bone` | `#F2EDE2` | Headings, paper section |
| `--color-text` | `#B9B2A6` | Body text |
| `--color-muted` | `#8E887D` | Secondary text |

Legacy names (`--color-abyss`, `--color-deep`, `--color-teal`, `--color-amber`, `--color-jade`,
`--color-sage`, `--color-mist`) are aliased to the new palette so older components keep working;
prefer the semantic names in new work.

Typography uses Mea Culpa for display and page titles, Ovo for body and section headings, and IBM
Plex Mono for labels, numerals, nav and captions. All display faces are weight 400 only;
`font-synthesis: none` prevents the browser from faking bold.

## The hero blob

- `src/components/HeroVisual.astro` mounts the scene after the page loads, only on viewports
  `>= 800px` with WebGL available. On pointer-capable screens, a soft-edged lens of ASCII type
  grows out of the cursor inside the orb and retracts back into its last point when the cursor
  leaves; glyphs fade softly at the orb's rim instead of clipping. Reduced motion draws one
  static frame as the lens moves.
- `src/lib/three/blob.ts` owns the shader, camera, pointer/scroll response, and cleanup. It
  renders a single static frame when `prefers-reduced-motion: reduce` is set.
- `public/hero-blob.webp` is the fallback poster for mobile, no-WebGL, and slow connections; the
  ASCII lens still works over the poster when WebGL is unavailable.
- The orb (`clamp(380px, 37vw, 620px)` on desktop) is positioned to clear the `Portfolio / 2026`
  index and the script name at every breakpoint (≥24px gap, 800–1940px), and the nav has no top
  gradient band at rest.
- Navigation uses Astro's `ClientRouter`; the hero is torn down on `astro:before-swap` and
  remounted on `astro:page-load`, guarded by a boot token so only one canvas can exist.

## Accessibility and motion

- Skip link to `#main`, visible focus rings on every interactive element
- Reveal animations are CSS transitions triggered by `IntersectionObserver`; with reduced motion
  every reveal is marked visible immediately and Lenis is never initialised
- The hero canvas is `aria-hidden`; no content depends on WebGL
- Project filters expose `aria-pressed`

## Deploy

The build is fully static (`dist/`), so any static host works.

**Vercel**

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`

**Netlify / Cloudflare Pages** use the same build command and output directory.

Before deploying to a real domain, update `site` in `astro.config.mjs` and `url` in
`src/lib/content/local/site.ts`. `robots.txt` points at `/sitemap-index.xml`, which the sitemap
integration generates at build time.

## Customisation checklist

- [ ] Replace the persona in `src/lib/content/local/site.ts`
- [ ] Replace project records and images in `src/lib/content/local/projects.ts`
- [ ] Update `about.ts` and `gallery.ts`
- [ ] Set the real domain in `astro.config.mjs` and `site.ts`
- [ ] Regenerate OG cards and the hero poster
- [ ] Replace `public/favicon.svg`
