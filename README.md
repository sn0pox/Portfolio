# Abhay Vinod, Portfolio

Portfolio of Abhay Vinod, a 10th grade student at IISJed in Jeddah. Astro 7 static site,
TypeScript strict, hand-written CSS. No UI framework.

## Stack

- **Astro 7** static output with file-based routing and view transitions (`ClientRouter`)
- **TypeScript** strict, content validated with Zod in development
- **Motion (motion.dev)** for scroll reveals and the timeline rail
- **anime.js** for the hero intro timeline
- **Three.js** for the hero asteroid-belt planet, lazily imported on desktop with WebGL2
- **Fonts** Ovo (body and headings), Mea Culpa (hero last name), IBM Plex Mono (numerals), self-hosted through Fontsource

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
| `node scripts/make-og.mjs` | Regenerate `public/og.jpg` and `public/og/*.jpg` (needs dev server) |
| `node scripts/visual-check.mjs` | Capture screenshots of pages into `shots/` (needs dev server + local Chrome) |
| `node scripts/qa-check.mjs` | Automated checks for routing, reduced motion and keyboard focus |

The browser scripts use `playwright-core` with the locally installed Chrome. Change `CHROME`
at the top of each script if Chrome is installed elsewhere.

## Project structure

```
src/
  assets/            Images (Astro optimises imports)
  components/        Nav, Hero, HeroVisual, Statement, SelectedWork, ProjectCard,
                     FieldNotes, Capabilities, AboutTeaser, Roadmap, ContactCta, Footer
  layouts/           BaseLayout (head, metadata, ClientRouter, skip link)
  lib/
    content/         ContentRepository boundary
      types.ts       Content types
      schema.ts      Zod schemas
      repository.ts  Interface every adapter implements
      index.ts       Active adapter switch
      local/         Typed local content (edit these)
      adapters/      local adapter; add sanity.ts alongside it
    three/asteroid-belt.ts  Hero WebGL scene
  pages/             /, /work, /work/[slug], /about, /contact, 404
  scripts/motion.ts  Hero timeline, reveals, timeline rail, work filters
  styles/global.css  Design tokens, primitives, motion states
public/              favicon, OG cards, robots.txt
scripts/             OG + poster generation, visual and QA checks
```

## Editing content

All copy lives in `src/lib/content/local/`:

- `site.ts`: name, role, tagline, email, location, navigation, social links
- `projects.ts`: eight project records (slug, title, year, disciplines, summary, sections, stack, credits)
- `about.ts`: headline, bio, timeline, tools, recognition
- `gallery.ts`: field-notes gallery items (empty until real photographs are added)

Pages and components only read through `ContentRepository` (`src/lib/content/repository.ts`).
In development the local adapter parses each record with Zod (`src/lib/content/schema.ts`), so a
bad record fails loudly instead of rendering oddly.

Projects without a `cover` image show a typographic plate built from the project number, tags and
stack. To use a real photo, import it at the top of `projects.ts` and set `cover: importedImage`.
The case page then renders it automatically.

### Swapping in a CMS

1. Create `src/lib/content/adapters/sanity.ts` that implements `ContentRepository`.
2. Point `src/lib/content/index.ts` at it.
3. No page or component changes are needed.

## Design tokens

Defined once in `src/styles/global.css`:

| Token | Use |
| --- | --- |
| `--color-ink` | Page background, text on signal red |
| `--color-slate` | Panels and media wells |
| `--color-graphite` | Scrollbar and deeper surfaces |
| `--color-signal` | Accent, contact panel, hero last name |
| `--color-signal-soft` | Highlights on ink |
| `--color-signal-ink` | Accent type on bone paper |
| `--color-bone` | Headings and paper sections |
| `--color-text` | Body text on ink |
| `--color-text-muted` | Secondary text on ink |
| `--color-ink-text` | Body text on bone |
| `--color-ink-soft` | Secondary text on bone |

## Hero scene

- `HeroVisual.astro` fills the hero with the asteroid-belt planet scene after load, using WebGL2.
  Without WebGL it shows a simple CSS fallback.
- `src/lib/three/asteroid-belt.ts` is a vanilla Three.js port of the `AsteroidBeltPlanet` component.
  It owns the shaders, camera, pointer tilt, rock grabbing and throwing, belt flinging, and text
  shattering (`data-shatter`). Reduced motion draws one still frame. The canvas pauses off-screen
  and in hidden tabs.
- Navigation uses `ClientRouter`; the hero unmounts on `astro:before-swap` and remounts on
  `astro:page-load`, guarded by a boot token.

## Accessibility and motion

- Skip link to `#main`, visible focus rings on every interactive element
- If the motion script fails to load, the inline script removes the `js` class after 2 seconds, so
  all reveal content stays visible
- Reveals use opacity and transform only; with reduced motion everything is shown at once
- Hero canvas is `aria-hidden`; no content depends on WebGL
- Project filters expose `aria-pressed`

## Deploy

The build is static (`dist/`), so any static host works.

- **Vercel**: framework preset Astro, build `npm run build`, output `dist`
- **Netlify / Cloudflare Pages**: same build command and output directory

Before a domain change, update `site` in `astro.config.mjs` and `url` in
`src/lib/content/local/site.ts`. `public/robots.txt` points at `/sitemap-index.xml`, generated at
build time by the sitemap integration.

## Customisation checklist

- [ ] Replace the persona in `src/lib/content/local/site.ts`
- [ ] Replace project records and add cover images in `src/lib/content/local/projects.ts`
- [ ] Update `about.ts` and `gallery.ts`
- [ ] Set the real domain in `astro.config.mjs` and `site.ts`
- [ ] Regenerate OG cards and the hero poster
- [ ] Replace `public/favicon.svg`
