# StylistAI — AI-Powered Fashion & Style Recommendations

> Your wardrobe called. It wants a glow-up. ✨

<p align="center">
  <a href="https://github.com/waleedsworld/AI-Fashion/blob/main/LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-F43F5E.svg"></a>
  <img alt="React 18" src="https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-38BDF8?logo=tailwindcss&logoColor=white">
  <img alt="Tested with Vitest" src="https://img.shields.io/badge/tested_with-Vitest-6E9F18?logo=vitest&logoColor=white">
  <img alt="Node 18+" src="https://img.shields.io/badge/Node-18%2B-339933?logo=nodedotjs&logoColor=white">
  <img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg">
</p>

<p align="center">
  <img src="docs/media/demo.gif" alt="StylistAI in action — landing page, outfit gallery, Color Palette Studio and My Wardrobe" width="820" />
</p>

<p align="center"><em>From "I have nothing to wear" to "look at me go" — in one smooth scroll.</em></p>

---

### Try it in 30 seconds

```bash
git clone https://github.com/waleedsworld/AI-Fashion.git && cd AI-Fashion && npm install && npm run dev
```

Then open **http://localhost:8080** — that's it. (Prefer the step-by-step version? See
[Quick start](#quick-start-for-absolute-beginners) below.)

**StylistAI** is a polished, single-page web app that turns "I have nothing to wear" into
"look at me go." Upload an outfit photo, tell it a little about your taste, and get
personalized style advice, curated outfit inspiration, and color guidance — all wrapped in a
warm, editorial-feeling interface that would not look out of place in a glossy magazine.

---

## What's new in this release ✨

This cycle was a proper wardrobe overhaul. Four headline features, plus a full
polish-and-harden pass under the hood:

- 🧺 **My Wardrobe** — tap the ♥ on any outfit or inspiration and it's *saved for keeps*.
  Your picks persist across reloads (localStorage-backed), the header shows a live saved-count
  badge, and a dedicated **/wardrobe** page gathers everything in one editorial board with a
  friendly empty-state to get you started.
- 🎨 **Color Palette Studio** — pick a colour you love (or hit **Surprise me**, or start from a
  seasonal mood) and StylistAI builds coordinated wardrobe palettes around it —
  *complementary, analogous, triadic,* and the neutrals that tie it all together. Tap any
  swatch to copy its hex. Powered by a from-scratch HSL colour-harmony engine.
- 💅 **Editorial-luxury redesign** — a refreshed visual system: softer shadows, tactile card
  hovers with a "view look" affordance, a scroll-progress bar, gradient scrims and a
  magazine-grade type rhythm throughout.
- 🧪 **A/B landing hero** — two hero treatments behind a `?variant=b` toggle so we can test
  which story converts. See [`docs/LANDING_AB_VARIANTS.md`](docs/LANDING_AB_VARIANTS.md).

**Under the hood, also shipped:**

- ♿ **Accessibility & performance** — route-level code-splitting (each page is its own lazy
  chunk), a skip-to-content link, proper landmarks and `aria-current` nav state, and full
  `prefers-reduced-motion` support.
- 📱 **Mobile & tablet hardening** — a real mobile menu with body-scroll lock, Escape-to-close,
  tap-outside scrim, and auto-close on rotation to desktop width.
- ✅ **Test suite + CI** — 37 unit/component tests (Vitest + Testing Library), a Playwright
  e2e smoke suite, and a GitHub Actions workflow that runs it all.
- 🔎 **Discoverability & packaging** — `robots.txt`, `sitemap.xml`, a PWA `site.webmanifest`,
  JSON-LD structured data, and app icons.

---

## What you get

- 🎨 **AI style analysis** — upload an outfit photo and get instant, tailored style advice.
- 👗 **Curated outfit inspiration** — a filterable showcase of looks by occasion
  (Casual, Formal, Business, Athletic, Evening).
- 🧺 **My Wardrobe** — save any outfit or inspiration; it persists across visits.
- 🌈 **Color Palette Studio** — generate coordinated palettes from any base colour.
- 🧭 **Style profile** — capture your preferences, body type, and goals so recommendations
  actually feel like *you*.
- 💳 **Subscription flow** — Supabase-backed plans and a payment callback, wired end-to-end.
- ⬆️ **Back-to-top & scroll-restore** — smooth navigation that always lands you at the top of
  a new page, with a tidy floating "back to top" button once you've scrolled.
- 📱 **Fully responsive** — a proper mobile nav drawer and layouts that behave from phone to
  ultrawide.

## Screenshots

| Home — light | Home — dark |
| --- | --- |
| ![StylistAI home, light theme](docs/media/screenshot-home-light.png) | ![StylistAI home, dark theme](docs/media/screenshot-home-dark.png) |

| Color Palette Studio (new) | Outfit showcase |
| --- | --- |
| ![Color Palette Studio](docs/media/screenshot-color-studio.png) | ![Outfits page](docs/media/screenshot-outfits.png) |

<p align="center">
  <img src="docs/media/screenshot-mobile-home.png" alt="StylistAI home on mobile" width="260" />
  &nbsp;&nbsp;
  <img src="docs/media/screenshot-mobile-wardrobe.png" alt="My Wardrobe on mobile" width="260" />
</p>

## A/B landing hero

The landing page ships with two hero treatments so we can measure which framing converts:

| Variant | How to view | Focus |
| --- | --- | --- |
| **A** (default) | `http://localhost:8080/` | "Elevate Your Style with AI" — aspirational |
| **B** | `http://localhost:8080/?variant=b` | An alternate value-first hook |

The choice sticks for the session. Full notes in
[`docs/LANDING_AB_VARIANTS.md`](docs/LANDING_AB_VARIANTS.md).

## Tech stack

- **Framework:** React 18 + TypeScript
- **Build tool:** Vite 5 (with the SWC React plugin — fast, no fuss)
- **Styling:** Tailwind CSS + a hand-tuned warm design system, Radix UI primitives (shadcn/ui)
- **Data & auth:** Supabase (`@supabase/supabase-js`)
- **Server state:** TanStack Query
- **Routing:** React Router v6 (lazy-loaded routes)
- **Testing:** Vitest + Testing Library, Playwright (e2e)
- **Icons:** lucide-react

## Quick start (for absolute beginners)

Never run a JavaScript project before? No worries — follow these exactly and you'll be
looking at StylistAI in a couple of minutes.

### 1. Prerequisites

You need **Node.js 18 or newer** (which comes with `npm`). Check what you have:

```bash
node -v
npm -v
```

If `node -v` prints something lower than `v18`, or the command isn't found, grab the LTS
installer from <https://nodejs.org> and run it, then reopen your terminal.

### 2. Get the code

```bash
git clone https://github.com/waleedsworld/AI-Fashion.git
cd AI-Fashion
```

### 3. Install the dependencies

```bash
npm install
```

This downloads everything the app needs into a `node_modules/` folder. Grab a coffee — it's
usually quick. ☕

### 4. Run it

```bash
npm run dev
```

You'll see a local URL in the terminal (Vite serves on **http://localhost:8080** by default).
Open it in your browser and you're styling.

To stop the server, press `Ctrl + C` in the terminal.

### 5. Build for production (optional)

```bash
npm run build
npm run preview
```

`build` produces an optimized bundle in the `dist/` folder; `preview` serves that bundle
locally so you can sanity-check it before deploying anywhere.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Produce an optimized production build in `dist/` |
| `npm run build:dev` | Build using development mode settings |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run test` | Run the Vitest unit/component suite |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e` | Run the Playwright end-to-end smoke tests |

## Project structure

```
src/
├── components/      # Reusable UI + section components (hero, features, showcase, footer…)
│   └── ui/          # shadcn/ui primitives (buttons, dialogs, cards, toasts…)
├── pages/           # Route-level pages (Index, Outfits, ColorStudio, Wardrobe, StyleAdvice…)
├── hooks/           # Custom hooks (useWardrobe, use-variant, use-mobile, useSubscription…)
├── services/        # Payment & subscription business logic
├── integrations/    # Supabase client + generated types
├── lib/             # Small utilities (incl. the colour-harmony engine)
└── test/            # Test setup

e2e/                 # Playwright specs
supabase/
└── functions/       # Edge function(s), e.g. the payment handler
```

## Configuration

The Supabase client lives in `src/integrations/supabase/client.ts` and ships with a public
**anon** key — the key that's *designed* to be exposed to the browser. If you want to point
the app at your own Supabase project, swap the URL and anon key there (and update
`supabase/config.toml`).

## Live demo

Live demo — deploying soon.

## License

MIT — style responsibly. 💁
