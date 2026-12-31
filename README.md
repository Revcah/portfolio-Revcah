# Portfolio Revcah — Angin (Wind / Light Blue)

Next.js portfolio for Muhamad Reva Cahyadi (Revcah). Light-blue Jakarta-sky
theme with wind animation — our own theme, inspired only by the structure and
education-map idea of the reference site (no winter/snow copy).

**Live:** https://revcah.vercel.app
**Repo:** https://github.com/Revcah/portfolio-Revcah (pushes to `main`
auto-deploy on Vercel)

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

Home · About · Education · Project · Certifications · Contact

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
- **Education map** — editorial ledger + illustrated Java map. Scrolling
  pans/zooms the map through five stops: TK Islam Baitussalam and SDS
  Yappenda (Jakarta Utara) → SMP and SMA Pondok Pesantren La Tansa
  (Parakansantri, Lebak, Banten) → D3 Manajemen Informatika, Politeknik
  LP3I Jakarta. The route line draws itself and a plane flies it (damped,
  frame-rate-independent camera lerp). Pins are clickable, and there is a
  "Skip the flight" link.
- **Projects** — Fortunexus (KMIPN game), RasaKita (mobile), This Portfolio;
  filter All / Game / Mobile / Web, hover preview, click opens a detail
  modal with image on top (Prev/Next, arrow keys, Esc).
- **Certifications** — KMIPN VIII 2026 + IC-BESTS 2026, framed hanging
  exhibits with an index selector, click for lightbox. Add a certificate by
  adding one entry to the `certs` array (both languages) + its image.
- **Contact** — logo orbs (email, LinkedIn, GitHub, Instagram, WhatsApp)
  with copy actions, Download CV (hero, contact, footer), topic links change
  the message hint; the form opens the visitor's email app pre-filled.
- **EN / ID toggle** with loading animation, wind sound (WebAudio, toggle in
  nav), dawn intro loader, mobile menu.
- Scrollspy nav, scroll progress bar, animated counters, GSAP reveals,
  Lenis smooth scroll, `prefers-reduced-motion` respected.

## SEO / publishing

- `metadataBase`, canonical, Open Graph, and Twitter URLs are absolute
  against https://revcah.vercel.app (`app/layout.tsx`), with
  `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg`, and a JSON-LD Person.
- Education years are intentionally not shown (not supplied).
- KMIPN personal role/process is not stated (not supplied).

## Assets

- `public/person.webp` — Revcah photo (hero lanyard ID card)
- `public/cert-kmipn.webp` / `public/cert-icbests.webp` — certificates
- `public/project-*.webp` — Fortunexus, RasaKita, and portfolio screenshots
- `public/education-map.webp` — illustrated Java map
- `public/og.jpg` — 1200×630 social-share preview
- `public/logos/*.svg` — tech stack logos (Simple Icons)
- `public/Muhamad-Reva-Cahyadi-CV.pdf` — downloadable CV

Motion/color system: palette + easing/duration tokens live in
`app/globals.css` (`--sky-*`, `--sun*`, `--leaf*`, `--ease-out/spring/soft`);
tilt cards, galaxy parallax and the map camera all use exponential lerp.

Stack: Next.js 16.5.3, React 19, GSAP + ScrollTrigger, Lenis, Tailwind CSS 4.
Static site, no database needed. Deployed on Vercel:
https://revcah.vercel.app
