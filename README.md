# Portfolio Revcah — Angin (Wind / Light Blue)

Next.js portfolio for Muhamad Reva Cahyadi (Revcah). Light-blue Jakarta-sky
theme with wind animation — our own theme, inspired only by the structure and
education-map idea of the reference site (no winter/snow copy).

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Production check:

```bash
npm run build
npm run lint
npm run start
```

## Sections

Home · About · Education · Project · Experience · Certifications · Contact

## Interactions

- **Wind canvas** — green leaves (stem + veins, fluttering) blown sideways
  by a breathing breeze with natural gusts; wind streaks appear when it
  picks up. Move the mouse to stir the air (nearby leaves get pushed),
  click anywhere for a leaf burst. Physics is delta-time based, so it
  moves identically on 60Hz and 120Hz screens.
- **Swaying / draggable cards** — the hero photo card and project cards hang
  from strings, sway in the breeze, can be dragged, and spring back.
- **Tech stack galaxy** (About) — light-blue spiral galaxy: tech chips orbit
  a glowing core on three tilted rings with depth scaling, hover eases the
  orbit slower, and a UFO periodically steals a chip (click it to chase it
  away and get the chip back).
- **Education map** — left text panel + right illustrated Java map. Scrolling
  pans/zooms the map SD Jakarta → SMP Banten → Politeknik LP3I Jakarta, the
  route line draws itself and a plane flies it (damped, frame-rate-independent camera lerp; plane bobs/rolls and its heading is smoothed). Pins and dots are clickable,
  and there is a "Skip the flight" button.
- **Projects** — category filter (All / Web / Mobile / Data), tilt + sheen
  on hover, click opens a detail modal (Prev/Next, arrow keys, Esc).
- **Certifications** — real KMIPN VIII 2026 certificate image, click for lightbox.
- **Contact** — topic chips change the message hint, copy buttons (GitHub
  copies for real), demo form (no backend yet).
- Scrollspy nav, scroll progress bar, animated counters, GSAP reveals,
  Lenis smooth scroll, `prefers-reduced-motion` respected.

## Still to fill in

- SD school name + years (Jakarta) — `[TO FILL]` in `app/page.tsx` (`STOPS`)
- SMP school name + years (Banten) — `[TO FILL]`
- Email and LinkedIn — `[TO FILL]`
- KMIPN role / process in the project modal — `[TO FILL]`
- Class-leader and study start dates in Experience — `[TO FILL]`
- Contact form backend

## Assets

- `public/person.png` — Revcah photo cutout (reused from the 3D portfolio)
- `public/cert-kmipn.png` — real KMIPN VIII 2026 finalist certificate
- `public/logos/*.svg` — tech stack logos (Simple Icons)

Motion/color system: palette + easing/duration tokens live in
`app/globals.css` (`--sky-*`, `--sun*`, `--leaf*`, `--ease-out/spring/soft`);
tilt cards, galaxy parallax and the map camera all use exponential lerp.

Stack: Next.js 16.5.3, React 19, GSAP + ScrollTrigger, Lenis, Tailwind CSS 4.
Not deployed.
