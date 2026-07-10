# Our Next Chapter

An interactive documentary experience — *the story of a community, the journey of a leader, the
future we build together* — built as a scroll-driven, cinematic single-page site.

This is not a campaign landing page. The community is the protagonist throughout; the leader
appears as a listener and collaborator, never as the visual center of the story.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · GSAP +
ScrollTrigger · Lenis smooth scroll · `next/font` · `next/image`-ready media layer.

**On Three.js / React Three Fiber:** deliberately not used. Every effect the brief called for —
parallax landscapes, pinned scroll chapters, a constellation-style map, a night starfield — is
achievable with GSAP ScrollTrigger, Framer Motion, and a plain 2D canvas at a fraction of the
bundle size and GPU cost. `Starfield.tsx` is a good example: a twinkling night sky in ~70 lines
of canvas code instead of a full R3F scene graph. The architecture (isolated `sections/`,
dynamic imports per chapter) makes it straightforward to swap in R3F later for a specific moment
(e.g. a real 3D flyover of the land in Chapter 1) without touching anything else.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` produces a production build; `npm run typecheck`
runs a standalone `tsc --noEmit` pass.

## No external images — the placeholder media system

Per the brief, nothing here is fetched from the internet. Every visual is a placeholder built
from CSS gradients + an SVG noise layer, toned to match its subject (dawn, earth, forest, dusk,
night, sand) — but each one carries a full, production-ready **AI image generation prompt** as
metadata, so real photography or AI-generated assets can be produced later from a single,
consistent creative brief.

- `src/content/mediaPrompts.json` — the full catalog (drone, portraits, markets, schools,
  hospitals, women entrepreneurs, youth, roads, mosques, architecture, nature, mountains, rain,
  sunrise, gatherings, children learning, healthcare workers, agriculture, business owners,
  volunteers, and the leader).
- `src/components/ui/PlaceholderImage.tsx` — renders the placeholder and exposes the prompt via
  `title`, `data-prompt`, and `data-media-id` on the DOM node, plus a real `alt`-equivalent via a
  visually-hidden `<figcaption>`. A future asset pipeline can just query
  `[data-prompt]` across the rendered pages to export every prompt in the site.

To swap in a real asset once it's generated, the cleanest path is extending `PlaceholderImage` to
accept an optional `src` and fall through to `next/image` when present — the prompt catalog and
every call site stay unchanged.

## Structure

```
src/
  app/                  # App Router: layout (fonts, providers), page (chapter order), globals.css
  components/
    layout/             # SmoothScrollProvider (Lenis+GSAP), CursorContext/CustomCursor,
                         # AmbientAudioProvider, Navigation, Footer, SkipLink, ProgressIndicator
    ui/                 # PlaceholderImage, AnimatedText, MagneticButton, GrainOverlay,
                         # FloatingParticles, Starfield, ChapterHeading
    sections/            # Opening + the seven chapters
    timeline/, map/, stories/   # The Journey timeline, the district map, community story cards
  content/               # All copy + media direction as JSON — edit the story without touching code
  hooks/                 # useLenis (via SmoothScrollProvider), useScrollProgress, useMagneticHover,
                          # useAmbientAudio, usePrefersReducedMotion, useDeviceCapability
  lib/                   # gsap.ts (plugin registration), media.ts (prompt lookup + tone gradients)
  types/                 # Shared content types
```

## Motion architecture

- **Lenis** owns physical scrolling; **GSAP ScrollTrigger** reads from it (`SmoothScrollProvider`)
  so every pinned section stays perfectly in sync with the smoothed scroll position.
- Three sections use a **pinned scrub timeline**: the Opening (darkness → dawn → two sentences →
  the leader walks in), The Journey (vertical scroll drives horizontal travel through time), and
  Hope's "Imagine…" sequence (one sentence dissolving into the next).
- Everything else uses **Framer Motion `whileInView`**, which is cheaper and reads just as
  intentional for content that doesn't need to be pinned.
- `usePrefersReducedMotion` is checked at every animation entry point: reduced-motion visitors get
  the same content with instant or near-instant transitions instead of skipped content.
- `useDeviceCapability` trims particle counts and star counts on lower-end/coarse-pointer devices.

## Accessibility

Semantic landmarks (`header`/`nav`, `main`, `section[aria-label]`, `footer`), a skip link, visible
focus rings on every interactive element, real `alt` text for every placeholder image (kept
separate from the AI prompt), keyboard-operable map and story cards, and a global
`prefers-reduced-motion` CSS fallback in addition to the per-component checks above.

## What's not wired up

- `public/audio/` needs two real audio files (see `public/audio/README.md`) — the site is silent
  and fully functional without them.
- The two closing CTAs (`Join the Movement`, `Read the Full Plan`) are intentionally inert —
  point them at real routes/forms when those exist.
