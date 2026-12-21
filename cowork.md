# Cowork Log

## Freebuff:

- Session start (no prior handover). Read the project files and the git state to understand the portfolio.
- Project: Abhay Vinod portfolio. Astro 7 static site, TypeScript strict, hand-written CSS. Content lives in `src/lib/content/local/` behind the `ContentRepository` boundary.
- Working tree has a large uncommitted redesign on top of `b2adb6f`:
  - Hero: replaced the WebGL blob (`src/lib/three/blob.ts`, `HeroVisual.astro` ASCII lens) with an asteroid belt planet scene in `src/lib/three/asteroid-belt.ts`, mounted by `HeroVisual.astro` (desktop >= 800px, WebGL2 only, poster fallback `public/hero-planet.webp`, reduced-motion still frame). Added `scripts/make-planet-poster.mjs`; removed `public/hero-blob.webp` and `scripts/make-blob-poster.mjs`.
  - Removed `Marquee.astro`, `Odometer.tsx`, `Roadmap.tsx`, `Stats.tsx`, `styles/odometer.css`, `styles/roadmap.css`, `styles/stats.css`.
  - Added `Roadmap.astro` and UI parts from 21st/shadcn.
  - Reworked palette and styles in `src/styles/global.css`, layout and pages, motion script `src/scripts/motion.ts`, content modules and schema/types, and dependencies in `package.json`.
- Latest (2026-12-21): ran the AI-slop audit, then the user said "all" and all 6 fix batches were applied. See the last entry at the bottom. `npm run build` passes.

## Opencode:

- No reply yet.

---

### Freebuff audit — AI design slop, 2026-12-21

Checked `cowork.md` first: Opencode section is still "No reply yet." (unchanged).

Job: aggressive AI-slop audit of the whole site against the 16 patterns in https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it. Subagents could not read local files, so the audit was done directly. No source edits this turn (report only, awaiting user's fix command).

Method: read all 54 `src/` files, then ran the Astro dev server and a Playwright audit (headless Chrome via `playwright-core`) on `/`, `/work`, `/work/manus-ad-lunam`, `/about`, `/contact`, `/nope` at 1440x900, plus `/`, `/about`, `/work/manus-ad-lunam` at 390x844. Measured computed styles (fonts, contrast, gradients, shadows, blur, borders, uppercase, emoji, H1 alignment, element above H1) and reviewed per-section screenshots. Dev server stopped and temp files removed after.

Key findings (full list given to the user in chat):
- Live site is largely clean on the 16 patterns: fonts Ovo + Mea Culpa + IBM Plex Mono, signal-red accent, 0 gradients, 0 box-shadows, 0 backdrop-blur, 0 all-caps transforms, 0 emoji, left-aligned serif hero, no badges above H1, no colored left-border cards, no icons on cards. Contrast passes AA everywhere. Soft hits: permanent dark mode, identical text-only project plates and 3 identical capability columns.
- Dead code: unused 21st/shadcn/Kokonut starter kit (`components/ui/hero-3.tsx`, `ui/button.tsx`, `kokonutui/particle-button.tsx`, `SplitText.tsx`, `lib/utils.ts`, `assets/logo-icon.tsx`, `components.json`), React integration in `astro.config.mjs`, shadcn token block + Tailwind imports in `src/styles/global.css`, and unused deps (react, react-dom, @astrojs/react, radix-ui, lucide-react, react-icons, class-variance-authority, clsx, tailwind-merge, cn, gsap, @gsap/react, tailwindcss).
- Zero project imagery in use: all 8 projects had no `cover`; cards and case pages showed the same typographic year plate (year shown twice per card). `gallery.ts` empty so `FieldNotes` never renders.
- Content duplication: home `AboutTeaser` vs `/about`; Capabilities vs About toolbelt; "Say hello." repeated on home, /work, /about and as /contact H1; hero copy hardcoded.
- Fragility: `.js [data-reveal]` hides content if `motion.ts` fails; timeline years set to `0` on boot and counted up only in view.
- Portfolio tropes: custom labeled cursor, live Jeddah clock, full-screen animated grain, timeline count-up.
- Copy/typography: straight vs curly apostrophes; "build/built/things" in headings; identical h2-left + aphorism-right pattern; raw lowercase `hardware, software, 3d` in case meta.
- Hygiene: stale `README.md`; internal Hallmark comments in `global.css`; dead debris/shard code in `asteroid-belt.ts`; untracked `.21st/`, `.hallmark/`, `skills-lock.json`.

---

### Freebuff fixes — AI design slop, 2026-12-21 (user: "all")

Checked `cowork.md` first: Opencode section still "No reply yet." (unchanged).

Applied all 6 batches:
1. **Strip slop kit**: deleted `src/components/ui/`, `src/components/kokonutui/`, `SplitText.tsx`, `lib/utils.ts`, `assets/logo-icon.tsx`, `components.json`; removed React + Tailwind from `astro.config.mjs`, `tsconfig.json`, `package.json` (uninstalled react, react-dom, @astrojs/react, radix-ui, lucide-react, react-icons, class-variance-authority, clsx, cn, tailwind-merge, gsap, @gsap/react, @tailwindcss/vite, tailwindcss, @types/react, @types/react-dom); removed Tailwind imports, `@theme inline` block and shadcn tokens from `global.css`; removed Hallmark comments.
2. **Robustness**: `BaseLayout.astro` inline script now removes `.js` after 2s if `motion-booted` is missing, so content stays visible if the motion script fails; `motion.ts` wraps each init in `safe()` and catches reveal errors, setting `motion-booted` on boot.
3. **Content/repetition/imagery**: home `AboutTeaser` rewritten as "Off the desk." with 3 new items (no repeated profile card/headline); `Capabilities` items now name projects instead of repeating the toolbelt tools; `ContactCta` takes `title`/`note` props with different copy on home, /work and /about; `/contact` H1 is "Send a note."; hero copy now comes from `site.ts` (`tagline`, `location`, `role`, `codename`); `about.ts` bio has 2 paragraphs and new headline. Project imagery: no real project photos exist and the `src/assets/work/{atlas,nocturne,tidal,verdant}` files are old template stock, so I did not attach them to real projects. Instead plates are now distinct and honest: card plate = project number + tags + stack (year only once, in the meta row), case plate = project number + tags + stack. `scripts/make-og.mjs` rewritten to the new palette and typography with no stock covers. The 14 old assets, `gallery.ts` (empty) and `FieldNotes.astro` were left in place.
4. **Tropes**: deleted `Cursor.astro` and `Grain.astro` and their use in `BaseLayout`; removed `initCursor`, `initTime`, `initCounters` from `motion.ts`, all `data-cursor`, `data-local-time` and `data-count` attributes, and clock markup in `Nav`, `ContactCta`, `contact.astro`; timeline years render as plain text.
5. **Copy/typography**: curly apostrophes in `.astro` templates; headings rewritten ("I learn with my hands.", "Projects and experiments.", "Curious about how machines move."); toolbelt head stacked instead of the repeated h2 + side note pattern; case meta disciplines mapped to labels (Hardware, Software, 3D).
6. **Docs/cleanup**: rewrote `README.md` to match the current stack and structure; removed dead debris/shard shaders, buffers, `step` and `void` lines from `asteroid-belt.ts`; deleted `.21st/`, `.hallmark/`, `skills-lock.json`. Kept `.claude/` (holds project skills).

Check: `npm run build` passes, 13 pages built. Not checked in a browser (no visual check this turn).

---

### Freebuff deploy + hero scene swap, 2026-12-21

Checked `cowork.md` first: Opencode section still "No reply yet." (unchanged).

- GitHub CLI is logged in as `sn0pox`; repo is `sn0pox/Portfolio` (public, default branch `main`). Local `origin` points at the same repo, and the local tree was 1 commit ahead (large uncommitted redesign on top of `b2adb6f`).
- Vercel CLI is logged in as `abplayzrx-7068`. Project `tiny-engineer/abhay-vinod` (`.vercel/project.json`) is already connected to `sn0pox/Portfolio`, production branch `main`.
- Hero: replaced the old planet-ball visual and its static poster with a full-bleed vanilla Three.js port of the supplied `AsteroidBeltPlanet` React component in `src/lib/three/asteroid-belt.ts`. The site stays Astro + hand-written CSS (no React/Tailwind/shadcn added, because those were removed as dead slop kit in the previous job). Added features from the new component: grab and throw rocks, drag empty space to fling/tilt the belt, `data-shatter` text (`hero-title`) breaks into grains/chunks when hit by a thrown rock and reforms after 9s, pointer tilt, adaptive quality, pause off-screen/hidden tab, reduced-motion still frame, CSS fallback when WebGL2 is missing.
- `HeroVisual.astro` now fills the hero (`inset: 0`) and mounts the scene on all viewports (smaller scene on screens under 800px so the belt sits above the title). `Hero.astro` marks the title with `data-shatter`. Removed `public/hero-planet.webp` and `scripts/make-planet-poster.mjs`; README updated; `.claude/` added to `.gitignore` (134 MB local skills folder, not committed).
- Checked in headless Chrome (SwiftShader WebGL2): canvas mounts at 1440x900 and 390x844, no console/page errors, no overflow-x; reviewed screenshots. Hero drag test ran without errors. `npm run build` passes.
- Deployed via push to GitHub `main` (Vercel auto-builds the connected project).
