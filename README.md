# Loom Biosciences — Biotech Landing Page

A premium, animation-driven biotechnology landing page built for **Round 1 — Creative Frontend Developer, Task 01**.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · GSAP · Three.js · HTML5 Canvas

---

## 1. Setup & Local Development

Requirements: Node.js 18+ and npm.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check + production build (outputs to /dist)
npm run build

# preview the production build locally
npm run preview
```

No environment variables or API keys are required — the contact form is a client-side demo (it simulates a send and resets after ~3 seconds; wire it to your own endpoint/ESP in `src/components/CTA.tsx`).

## 2. Deployment

The project is a static Vite build, so it deploys to any static host:

- **Vercel:** `vercel` in the project root (framework preset: Vite), or connect the GitHub repo in the Vercel dashboard — no config needed.
- **Netlify:** Build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** run `npm run build`, then publish the `dist/` folder (e.g. via the `gh-pages` package or a GitHub Actions workflow).

## 3. Project Structure

```
src/
  components/
    IntroCurtain.tsx    — loom-thread curtain wipe on page load (GSAP)
    CustomCursor.tsx     — coral dot + lagging ring cursor (fine-pointer devices only)
    Nav.tsx               — sticky nav, scroll state, mobile menu
    Hero.tsx              — centered headline over a full-bleed diagonal 3D backdrop
    LoomScene3D.tsx        — the woven double-helix, real Three.js (lazy-loaded)
    LoomCanvas.tsx          — click-and-drag "pluckable" thread visual (2D fallback if WebGL is unavailable)
    About.tsx                — platform thesis + count-up stats
    Technology.tsx             — 4-step pipeline, hover-to-expand cards
    Capabilities.tsx            — 6 hover-to-flip cards
    Impact.tsx                   — animated stat grid, hover-to-expand detail notes
    CTA.tsx                       — final conversion section + form
    Footer.tsx
    Reveal.tsx                     — shared scroll-reveal + persistent idle-float wrapper (Framer Motion)
    TiltCard.tsx                    — shared pointer-follow 3D tilt wrapper for card grids
    MagneticButton.tsx               — shared magnetic-hover CTA button
  hooks/
    useCountUp.ts       — number count-up on scroll-into-view
    useReducedMotion.ts
    useWebGLSupported.ts — feature-detects WebGL for the 3D/2D hero fallback
  index.css             — design tokens, base styles, non-utility CSS (grain, cursor, flip-card 3D, idle-float keyframes)
```

Every animated element degrades gracefully: `prefers-reduced-motion: reduce` disables the intro curtain, custom cursor, the 3D scene's rotation loop, the canvas animation, idle-float, and count-up easing — while keeping all content immediately visible and readable.

## 4. Design Approach

The brand concept is **"biology as textile"** — DNA and regulatory networks are treated visually and verbally as a woven fabric, giving the whole site a single coherent metaphor instead of the generic "helix + gradient" biotech look.

- **Palette — charcoal, coral, and white:** the two base surfaces are a warm off-white
  (`paper` `#FFFFFF`/`#F4F1EE`) and a deep charcoal (`ink` `#20252B`), used deliberately —
  charcoal for the site's dark sections (Footer, card backs, the Technology pipeline cards),
  white for everything else, never mixed on the same surface.
  - `gold` `#E8654F` — coral, the primary accent: buttons, the helix, hover states.
  - `gold-bright` `#F5836A` — a lighter coral, used specifically where the base coral doesn't
    clear accessible contrast against a dark background (see §5, "Accessibility").
  - `teal` `#3A3F45` / `signal` `#C97B5A` — secondary and tertiary accents for
    measured/expanded states and sparing highlight moments.
  - `ash` `#6E6A63` / `mist` `#AFAAA0` — secondary text tuned for light and dark surfaces
    respectively, each contrast-checked rather than picked by eye.
- **Type:** **Fraunces** (a variable serif with a real optical-size axis and expressive
  italics) for display headlines, paired with IBM Plex Sans for body copy and IBM Plex Mono
  for all labels/eyebrows/data. Fraunces reads noticeably more considered and editorial than
  a standard text serif, especially at large sizes and in italic (the hero's "*rewoven*").
- **Texture:** a near-invisible SVG film-grain overlay, a faint drifting warp/weft grid
  behind the light sections, and a warm paper tone keep the site from feeling like a flat
  SaaS template.

## 5. Animation Approach

- **Load:** a multi-panel curtain wipes away (GSAP), timed to finish just as the hero
  headline reveals line-by-line through a clipped-mask transform.
- **Scroll:** every section uses a shared `Reveal` component (Framer Motion `whileInView`)
  that fades/lifts/focuses content into place the first time it enters the viewport, then —
  where enabled — hands off into a slow, infinite side-to-side idle float, so the page keeps
  feeling alive rather than settling into a static screenshot after the first pass. Card
  grids, stat numbers, and section headings each use a slightly different amplitude/duration
  so nothing moves in unison.
- **Signature interaction — the 3D double weave:** a raw Three.js scene (`LoomScene3D.tsx`,
  lazy-loaded into its own bundle chunk, with an automatic Canvas2D fallback if WebGL isn't
  available) rendering two glowing strands woven around each other with cross-linking
  "ties," in place of a literal DNA illustration. It sits full-bleed behind the hero,
  oversized and rotated diagonally so it reads corner-to-corner rather than boxed into a
  panel, with a scroll-linked parallax drift and drag-to-spin interactivity.
- **Card interactions:** every card grid (Technology, Capabilities, Impact) is wrapped in a
  shared `TiltCard` component that leans the card toward the pointer in real 3D and drives
  hover-triggered behavior — the capability cards flip, the pipeline steps and stat cards
  expand — purely from pointer position, not a click, with `onFocus`/`onBlur` on the
  underlying button so keyboard users get the same behavior when they tab to a card.
- **Micro-interactions:** magnetic CTA buttons that lean toward the cursor, a custom
  two-part cursor (dot + lagging ring) that expands over interactive elements, count-up
  statistics and bar fills triggered on scroll, and a hover-glow on every tilt card tinted
  to the brand coral rather than a flat white highlight.
- **Accessibility:** skip link, visible focus rings, `aria-expanded`/`aria-pressed` on every
  interactive disclosure widget, and full `prefers-reduced-motion` support checked
  individually in each animated component (11 files) rather than one global toggle. Every
  text/background color pairing on the site was verified against WCAG AA contrast
  thresholds by direct calculation, not by eye — three borderline pairs (the section
  "eyebrow" labels and two small coral-on-dark labels) were found and corrected this way.

## 6. Notes for Reviewers

This repository intentionally keeps all copy, structure, and visual identity original — no
template or reference site was copied. The "Loom" concept (genome-as-fabric) was chosen
specifically to give the animation work (thread plucking, weave reveals, fabric-adjacent
iconography) a narrative reason to exist, rather than motion for its own sake.
