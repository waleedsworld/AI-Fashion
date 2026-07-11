import { useLocation } from "react-router-dom"

/**
 * Reads the active landing-page A/B variant from the URL query string.
 *
 * Usage: append `?variant=b` to any route to opt into the "B" experience.
 * Anything other than the literal value `b` (including no query param at all)
 * resolves to the default "a" variant, so the control experience is the
 * safe fallback for crawlers, shared links and mistyped values.
 *
 * @returns `"a"` (control) or `"b"` (challenger)
 */
export function useVariant(): "a" | "b" {
  const { search } = useLocation()
  const value = new URLSearchParams(search).get("variant")?.toLowerCase()
  return value === "b" ? "b" : "a"
}
