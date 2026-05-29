// Lightweight, dependency-free color harmony helpers for the Color Palette Studio.
// All functions are pure so they are trivial to reason about and test.

export interface Swatch {
  hex: string
  name: string
}

export interface HarmonyPalette {
  key: string
  label: string
  blurb: string
  swatches: Swatch[]
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export function hexToHsl(hex: string): [number, number, number] {
  let clean = hex.replace("#", "")
  if (clean.length === 3) {
    clean = clean.split("").map((c) => c + c).join("")
  }
  const r = parseInt(clean.slice(0, 2), 16) / 255
  const g = parseInt(clean.slice(2, 4), 16) / 255
  const b = parseInt(clean.slice(4, 6), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      default:
        h = (r - g) / d + 4
    }
    h /= 6
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)]
}

export function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360
  s = clamp(s, 0, 100) / 100
  l = clamp(l, 0, 100) / 100

  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2

  let r = 0
  let g = 0
  let b = 0
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]

  const toHex = (v: number) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, "0")
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase()
}

// Returns true when white text reads better than black on the given colour.
export function isDark(hex: string): boolean {
  const [, , l] = hexToHsl(hex)
  return l < 55
}

const toneName = (l: number, s: number): string => {
  if (l >= 82) return "Whisper"
  if (l >= 62) return "Soft"
  if (l >= 42) return s < 25 ? "Muted" : "Rich"
  if (l >= 24) return "Deep"
  return "Ink"
}

const swatch = (h: number, s: number, l: number): Swatch => {
  const hex = hslToHex(h, s, l)
  return { hex, name: toneName(l, s) }
}

export function buildHarmonies(baseHex: string): HarmonyPalette[] {
  const [h, s, l] = hexToHsl(baseHex)
  const base: Swatch = { hex: baseHex.toUpperCase(), name: "Anchor" }

  return [
    {
      key: "complementary",
      label: "Complementary",
      blurb: "High-contrast pairing for statement looks.",
      swatches: [
        base,
        swatch(h, clamp(s - 12, 8, 100), clamp(l + 18, 12, 92)),
        swatch(h + 180, s, l),
        swatch(h + 180, clamp(s - 15, 8, 100), clamp(l + 20, 12, 92)),
      ],
    },
    {
      key: "analogous",
      label: "Analogous",
      blurb: "Effortless, tonal outfits that feel cohesive.",
      swatches: [
        swatch(h - 30, s, clamp(l + 6, 10, 92)),
        base,
        swatch(h + 30, s, clamp(l - 4, 8, 90)),
        swatch(h + 60, clamp(s - 8, 8, 100), clamp(l + 10, 12, 92)),
      ],
    },
    {
      key: "triadic",
      label: "Triadic",
      blurb: "Balanced, playful colour blocking.",
      swatches: [
        base,
        swatch(h + 120, clamp(s - 6, 8, 100), l),
        swatch(h + 240, clamp(s - 6, 8, 100), l),
        swatch(h, clamp(s - 20, 6, 100), clamp(l + 24, 14, 94)),
      ],
    },
    {
      key: "neutrals",
      label: "Wardrobe Neutrals",
      blurb: "Grounding basics that pair with everything above.",
      swatches: [
        swatch(h, clamp(s - 30, 4, 40), 90),
        swatch(h, clamp(s - 25, 4, 40), 68),
        swatch(h, clamp(s - 20, 4, 45), 34),
        swatch(h, clamp(s - 15, 4, 50), 16),
      ],
    },
  ]
}

export interface SeasonPreset {
  key: string
  label: string
  hex: string
  hint: string
}

export const SEASON_PRESETS: SeasonPreset[] = [
  { key: "spring", label: "Spring", hex: "#E8A87C", hint: "Warm, fresh, peachy" },
  { key: "summer", label: "Summer", hex: "#8AA9C4", hint: "Cool, soft, airy" },
  { key: "autumn", label: "Autumn", hex: "#B5651D", hint: "Earthy, spiced, golden" },
  { key: "winter", label: "Winter", hex: "#5B3A8C", hint: "Bold, jewel-toned" },
]
