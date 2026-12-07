# Elias Vane — Portfolio

An editorial portfolio for a creative developer: serif display type, a deep jade palette, and a
liquid-jade blob rendered in WebGL. Built with Astro, shipped as static HTML.

The site is a complete, production-shaped shell with placeholder content. Swap the content
modules, the name, and the links, and it is ready for a real person.

## Stack

- **Astro 7** — static output, file-based routing, React available for islands
- **TypeScript** (strict) — typed content models validated with Zod in development
- **Tailwind v4** via `@tailwindcss/vite` plus a hand-written token layer in `src/styles/global.css`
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
  components/        Nav, Hero, HeroVisual, FieldNotes, ContactCta, Footer, ...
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
- `projects.ts` — four project records (slug, title, year, disciplines, summary, credits, images)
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
| `--color-ink` | `#0E1E22` | Footer, deep panels, text on amber |
| `--color-slate` | `#224248` | Page background |
| `--color-slate-2` | `#325E6A` | Capabilities panel, depth |
| `--color-teal` | `#44A1A4` | Accent, large text, links |
| `--color-teal-bright` | `#6FC3C4` | Links and highlights on ink |
| `--color-amber` | `#FF9A00` | The single warm moment (CTA, focus) |
| `--color-bone` | `#F2EFE6` | Headings, paper section |
| `--color-text` | `#C3D5D5` | Body text |
| `--color-muted` | `#9DBBBE` | Secondary text |

Legacy names (`--color-abyss`, `--color-jade`, `--color-sage`, `--color-mist`) are aliased to the
new palette so older components keep working; prefer the semantic names in new work.

Typography uses Mea Culpa for display and page titles, Ovo for body and section headings, and IBM
Plex Mono for labels, numerals, nav and captions. All display faces are weight 400 only;
`font-synthesis: none` prevents the browser from faking bold.

## The hero blob

- `src/components/HeroVisual.astro` mounts the scene after the page loads, only on viewports
  `>= 800px` with WebGL available.
- `src/lib/three/blob.ts` owns the shader, camera, pointer/scroll response, and cleanup. It
  renders a single static frame when `prefers-reduced-motion: reduce` is set.
- `public/hero-blob.webp` is the fallback poster for mobile, no-WebGL, and slow connections.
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
