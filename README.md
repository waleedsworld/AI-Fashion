# StylistAI — AI-Powered Fashion & Style Recommendations

> Your wardrobe called. It wants a glow-up. ✨

**StylistAI** is a polished, single-page web app that turns "I have nothing to wear" into
"look at me go." Upload an outfit photo, tell it a little about your taste, and get
personalized style advice, curated outfit inspiration, and color guidance — all wrapped in a
warm, editorial-feeling interface that would not look out of place in a glossy magazine.

<p align="center">
  <img src="docs/media/home-desktop.png" alt="StylistAI landing page" width="800" />
</p>

---

## Table of Contents

- [What you get](#what-you-get)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Quick start (for absolute beginners)](#quick-start-for-absolute-beginners)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Configuration](#configuration)
- [Live demo](#live-demo)
- [License](#license)

---

## What you get

- 🎨 **AI style analysis** — upload an outfit photo and get instant, tailored style advice.
- 👗 **Curated outfit inspiration** — a filterable showcase of looks by occasion
  (Casual, Formal, Business, Athletic, Evening).
- 🧭 **Style profile** — capture your preferences, body type, and goals so recommendations
  actually feel like *you*.
- 🌈 **Color coordination** — palette guidance that flatters your skin tone.
- 💳 **Subscription flow** — Supabase-backed plans and a payment callback, wired end-to-end.
- ⬆️ **Back-to-top & scroll-restore** — smooth navigation that always lands you at the top of
  a new page, with a tidy floating "back to top" button once you've scrolled.
- 📱 **Fully responsive** — a proper mobile nav drawer and layouts that behave from phone to
  ultrawide.

## Screenshots

| Outfit showcase | Style advice |
| --- | --- |
| ![Outfits page](docs/media/outfits-desktop.png) | ![Style advice page](docs/media/style-advice-desktop.png) |

<p align="center">
  <img src="docs/media/home-mobile.png" alt="StylistAI on mobile" width="280" />
</p>

## Tech stack

- **Framework:** React 18 + TypeScript
- **Build tool:** Vite 5 (with the SWC React plugin — fast, no fuss)
- **Styling:** Tailwind CSS + a hand-tuned warm design system, Radix UI primitives (shadcn/ui)
- **Data & auth:** Supabase (`@supabase/supabase-js`)
- **Server state:** TanStack Query
- **Routing:** React Router v6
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

## Project structure

```
src/
├── components/      # Reusable UI + section components (hero, features, showcase, footer…)
│   └── ui/          # shadcn/ui primitives (buttons, dialogs, cards, toasts…)
├── pages/           # Route-level pages (Index, Outfits, StyleAdvice, Profile, Accounts…)
├── hooks/           # Custom React hooks (use-mobile, use-toast, useSubscription)
├── services/        # Payment & subscription business logic
├── integrations/    # Supabase client + generated types
└── lib/             # Small utilities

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
