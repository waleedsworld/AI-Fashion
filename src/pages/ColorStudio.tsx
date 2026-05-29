import { useMemo, useState } from "react"
import { ButtonCustom } from "@/components/ui/button-custom"
import { useToast } from "@/hooks/use-toast"
import { Palette, Copy, Check, Shuffle, Sparkles } from "lucide-react"
import {
  buildHarmonies,
  isDark,
  SEASON_PRESETS,
  type Swatch,
} from "@/lib/color-harmony"

const randomHex = () => {
  const h = Math.floor(Math.random() * 360)
  const s = 45 + Math.floor(Math.random() * 40)
  const l = 40 + Math.floor(Math.random() * 25)
  // Reuse the harmony helper indirectly via a tiny inline conversion.
  const c = (1 - Math.abs((2 * l) / 100 - 1)) * (s / 100)
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l / 100 - c / 2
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

const ColorStudio = () => {
  const [base, setBase] = useState("#9B8D7A")
  const [copied, setCopied] = useState<string | null>(null)
  const { toast } = useToast()

  const harmonies = useMemo(() => buildHarmonies(base), [base])

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
    } catch {
      // Clipboard may be blocked; still give visual feedback.
    }
    setCopied(hex)
    toast({ title: "Copied to clipboard", description: hex })
    window.setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1400)
  }

  const surprise = () => setBase(randomHex())

  return (
    <div className="min-h-screen w-full bg-background font-sans">
      <section className="w-full pt-28 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-fashion-light px-4 py-1.5 text-xs font-medium text-fashion-accent">
              <Sparkles className="h-3.5 w-3.5" />
              New · Color Palette Studio
            </div>
            <h1 className="fashion-heading text-3xl font-semibold tracking-tight text-fashion-text sm:text-4xl">
              Find your perfect color story
            </h1>
            <p className="mt-4 text-fashion-text/70">
              Pick a color you love and we&apos;ll build coordinated wardrobe
              palettes around it — complementary, analogous, triadic, and the
              neutrals that tie it all together. Tap any swatch to copy its hex.
            </p>
          </div>

          {/* Controls */}
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-fashion-dark/10 bg-white/60 p-6 shadow-sm backdrop-blur-sm">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <label
                  htmlFor="base-color"
                  className="relative h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-full border border-fashion-dark/15 shadow-inner"
                  style={{ backgroundColor: base }}
                  aria-label="Choose base color"
                >
                  <input
                    id="base-color"
                    type="color"
                    value={base}
                    onChange={(e) => setBase(e.target.value.toUpperCase())}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </label>
                <div className="text-left">
                  <p className="text-xs uppercase tracking-wide text-fashion-text/50">
                    Base color
                  </p>
                  <p className="flex items-center gap-2 font-mono text-lg font-semibold text-fashion-text">
                    <Palette className="h-4 w-4 text-fashion-accent" />
                    {base}
                  </p>
                </div>
              </div>

              <ButtonCustom
                variant="outline"
                className="rounded-full"
                onClick={surprise}
              >
                <Shuffle className="mr-2 h-4 w-4" />
                Surprise me
              </ButtonCustom>
            </div>

            {/* Season presets */}
            <div className="mt-6 border-t border-fashion-dark/10 pt-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-fashion-text/50">
                Start from a seasonal mood
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SEASON_PRESETS.map((preset) => (
                  <button
                    key={preset.key}
                    onClick={() => setBase(preset.hex)}
                    className={`group rounded-xl border p-3 text-left transition-all hover:shadow-md ${
                      base.toUpperCase() === preset.hex.toUpperCase()
                        ? "border-fashion-accent ring-1 ring-fashion-accent"
                        : "border-fashion-dark/10"
                    }`}
                  >
                    <span
                      className="mb-2 block h-8 w-full rounded-md"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <span className="block text-sm font-medium text-fashion-text">
                      {preset.label}
                    </span>
                    <span className="block text-xs text-fashion-text/50">
                      {preset.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Palettes */}
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {harmonies.map((palette) => (
              <div
                key={palette.key}
                className="overflow-hidden rounded-2xl border border-fashion-dark/10 bg-white shadow-sm"
              >
                <div className="flex items-baseline justify-between px-5 pt-5">
                  <h2 className="fashion-heading text-lg font-semibold text-fashion-text">
                    {palette.label}
                  </h2>
                </div>
                <p className="px-5 pb-4 text-sm text-fashion-text/60">
                  {palette.blurb}
                </p>
                <div className="flex h-28 w-full">
                  {palette.swatches.map((sw: Swatch, i: number) => {
                    const dark = isDark(sw.hex)
                    const isCopied = copied === sw.hex
                    return (
                      <button
                        key={`${palette.key}-${i}`}
                        onClick={() => copyHex(sw.hex)}
                        title={`Copy ${sw.hex}`}
                        className="group relative flex flex-1 flex-col items-center justify-end gap-1 pb-3 transition-[flex] duration-300 hover:flex-[1.4]"
                        style={{ backgroundColor: sw.hex }}
                      >
                        <span
                          className={`opacity-0 transition-opacity group-hover:opacity-100 ${
                            dark ? "text-white/90" : "text-black/70"
                          }`}
                        >
                          {isCopied ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </span>
                        <span
                          className={`font-mono text-[10px] tracking-tight ${
                            dark ? "text-white/85" : "text-black/70"
                          }`}
                        >
                          {sw.hex}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-xl text-center text-xs text-fashion-text/40">
            Palettes are generated locally in your browser using color theory —
            nothing leaves your device.
          </p>
        </div>
      </section>
    </div>
  )
}

export default ColorStudio
