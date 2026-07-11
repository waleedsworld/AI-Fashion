# Landing Page A/B Variants

StylistAI ships an A/B experiment on the landing-page hero. The variant is
selected entirely from the URL query string — no cookies, no build flags — so
links can be shared, bookmarked and split-tested without any server logic.

## How to switch variants

| URL                       | Variant | Experience                          |
| ------------------------- | ------- | ----------------------------------- |
| `/`                       | A       | Control (default)                   |
| `/?variant=b`             | B       | Challenger                          |
| `/?variant=<anything>`    | A       | Falls back to control safely        |

The value is case-insensitive; only the literal `b` opts into the challenger.
Anything else — including a missing or malformed param — resolves to the
control, so crawlers and mistyped links always get a valid page.

## What differs

The experiment isolates the three highest-leverage hero elements. Everything
below the hero (features, showcase, CTA sections) is identical across variants.

| Axis      | Variant A (control)                          | Variant B (challenger)                                        |
| --------- | -------------------------------------------- | ------------------------------------------------------------- |
| Headline  | Brand-led: "Elevate Your Style with AI Fashion Expertise" | Benefit-led: "Your personal stylist, powered by AI" |
| Layout    | Centered single column                       | Asymmetric two-column: copy + 5-star social-proof card        |
| CTA       | Two equal-weight buttons                     | One high-emphasis primary CTA ("Style me now") + a low-friction text link |

## Implementation

- `src/hooks/use-variant.ts` — `useVariant()` reads `?variant` via React
  Router's `useLocation` and returns `"a"` or `"b"`.
- `src/components/hero-section.tsx` — Variant A hero (unchanged control).
- `src/components/hero-section-b.tsx` — Variant B hero (new).
- `src/pages/Index.tsx` — renders `<HeroSectionB />` when the variant is `b`,
  otherwise `<HeroSection />`. This is the only shared file touched, and the
  edit is a single conditional line plus imports.

To add a further variant, extend `useVariant()`'s return union and add a branch
in `Index.tsx` — the pattern generalises to any number of arms.
