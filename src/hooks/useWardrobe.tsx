import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

/**
 * A single saved fashion item in the user's wardrobe. Items can originate from
 * the Outfits showcase or the Inspirations gallery, so the shape is kept generic.
 */
export interface WardrobeItem {
  /** Stable identifier — for outfits/inspirations without a natural id we derive
   *  one from the title so the same look is never saved twice. */
  id: string
  type: "outfit" | "inspiration"
  image: string
  title: string
  description?: string
  tags?: string[]
  /** Epoch ms when the item was saved — used for "recently added" sorting. */
  savedAt: number
}

/** Input accepted by {@link WardrobeContextValue.toggle}. `savedAt` is stamped
 *  automatically so callers only supply the descriptive fields. */
export type WardrobeInput = Omit<WardrobeItem, "savedAt">

interface WardrobeContextValue {
  items: WardrobeItem[]
  count: number
  isSaved: (id: string) => boolean
  /** Adds the item if absent, removes it if already saved. Returns the new state
   *  (`true` = now saved) so callers can show the right toast. */
  toggle: (item: WardrobeInput) => boolean
  remove: (id: string) => void
  clear: () => void
}

const STORAGE_KEY = "stylistai:wardrobe:v1"

const WardrobeContext = createContext<WardrobeContextValue | null>(null)

/** Build a URL/collision-safe id from a human title. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function readStorage(): WardrobeItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // Defensive filtering — ignore malformed rows so one bad entry can't break
    // the whole wardrobe.
    return parsed.filter(
      (row): row is WardrobeItem =>
        row &&
        typeof row.id === "string" &&
        typeof row.image === "string" &&
        typeof row.title === "string",
    )
  } catch {
    return []
  }
}

export function WardrobeProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WardrobeItem[]>(() => readStorage())

  // Persist on every change.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* localStorage may be unavailable (private mode / quota) — fail quietly. */
    }
  }, [items])

  // Keep multiple open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setItems(readStorage())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const isSaved = useCallback(
    (id: string) => items.some((it) => it.id === id),
    [items],
  )

  const toggle = useCallback((input: WardrobeInput) => {
    let nowSaved = false
    setItems((prev) => {
      const exists = prev.some((it) => it.id === input.id)
      if (exists) {
        nowSaved = false
        return prev.filter((it) => it.id !== input.id)
      }
      nowSaved = true
      return [{ ...input, savedAt: Date.now() }, ...prev]
    })
    return nowSaved
  }, [])

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<WardrobeContextValue>(
    () => ({ items, count: items.length, isSaved, toggle, remove, clear }),
    [items, isSaved, toggle, remove, clear],
  )

  return (
    <WardrobeContext.Provider value={value}>{children}</WardrobeContext.Provider>
  )
}

export function useWardrobe(): WardrobeContextValue {
  const ctx = useContext(WardrobeContext)
  if (!ctx) {
    throw new Error("useWardrobe must be used within a <WardrobeProvider>")
  }
  return ctx
}
