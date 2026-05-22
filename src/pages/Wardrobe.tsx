import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ButtonCustom } from "@/components/ui/button-custom"
import { useWardrobe, type WardrobeItem } from "@/hooks/useWardrobe"
import { Heart, Trash2, Shirt, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"
import { useMemo, useState } from "react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

type FilterKey = "all" | "outfit" | "inspiration"

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "outfit", label: "Outfits" },
  { key: "inspiration", label: "Inspirations" },
]

const SavedTile = ({ item }: { item: WardrobeItem }) => {
  const { remove } = useWardrobe()

  return (
    <div className="group relative overflow-hidden rounded-xl bg-fashion-light transition-all duration-300 hover:shadow-elegant animate-scale-in">
      <div className="aspect-[3/4] w-full overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full glass-effect px-2.5 py-1 text-xs font-medium capitalize text-fashion-text/80 shadow-soft">
        {item.type === "outfit" ? (
          <Shirt className="h-3 w-3" />
        ) : (
          <Sparkles className="h-3 w-3" />
        )}
        {item.type}
      </span>

      <button
        onClick={() => {
          remove(item.id)
          toast.success(`Removed "${item.title}" from your wardrobe`)
        }}
        aria-label={`Remove ${item.title} from wardrobe`}
        className="absolute right-3 top-3 rounded-full p-2 glass-effect shadow-soft transition-all hover:scale-110 active:scale-95 hover:text-red-500"
      >
        <Trash2 className="h-4 w-4" />
      </button>

      <div className="p-4">
        <h3 className="fashion-heading text-lg">{item.title}</h3>
        {item.description && (
          <p className="mt-1 text-sm text-fashion-text/70">{item.description}</p>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-fashion/50 px-2.5 py-0.5 text-xs text-fashion-text/80"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const Wardrobe = () => {
  const { items, count, clear } = useWardrobe()
  const [filter, setFilter] = useState<FilterKey>("all")

  const visible = useMemo(
    () =>
      filter === "all" ? items : items.filter((it) => it.type === filter),
    [items, filter],
  )

  const counts = useMemo(
    () => ({
      outfit: items.filter((it) => it.type === "outfit").length,
      inspiration: items.filter((it) => it.type === "inspiration").length,
    }),
    [items],
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="mb-10 text-center">
            <h1 className="fashion-heading text-3xl md:text-4xl mb-4">
              My Wardrobe
            </h1>
            <p className="fashion-subheading max-w-2xl mx-auto">
              Every outfit and inspiration you&apos;ve saved, gathered in one
              place. Your personal style board grows as you explore.
            </p>
          </div>

          {count === 0 ? (
            <div className="glass-card mx-auto max-w-lg px-6 py-16 text-center animate-fade-in">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-fashion-accent/10">
                <Heart className="h-8 w-8 text-fashion-accent" />
              </div>
              <h3 className="fashion-heading text-xl mb-2">
                Your wardrobe is empty
              </h3>
              <p className="text-fashion-text/70 mb-8">
                Tap the heart on any outfit or the bookmark on any inspiration to
                start building your collection.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Link to="/outfits">
                  <ButtonCustom variant="accent" className="rounded-full w-full sm:w-auto">
                    Browse Outfits
                  </ButtonCustom>
                </Link>
                <Link to="/inspirations">
                  <ButtonCustom variant="outline" className="rounded-full w-full sm:w-auto">
                    Explore Inspirations
                  </ButtonCustom>
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  {FILTERS.map((f) => {
                    const n =
                      f.key === "all" ? count : counts[f.key as "outfit" | "inspiration"]
                    return (
                      <ButtonCustom
                        key={f.key}
                        variant={filter === f.key ? "accent" : "subtle"}
                        className="rounded-full text-sm"
                        onClick={() => setFilter(f.key)}
                      >
                        {f.label}
                        <span
                          className={cn(
                            "ml-2 rounded-full px-2 py-0.5 text-xs",
                            filter === f.key
                              ? "bg-white/25"
                              : "bg-fashion-dark/10",
                          )}
                        >
                          {n}
                        </span>
                      </ButtonCustom>
                    )
                  })}
                </div>

                <ButtonCustom
                  variant="outline"
                  className="rounded-full text-sm"
                  onClick={() => {
                    clear()
                    toast.success("Wardrobe cleared")
                  }}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear all
                </ButtonCustom>
              </div>

              {visible.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="fashion-heading text-xl mb-2">
                    Nothing here yet
                  </h3>
                  <p className="text-fashion-text/70">
                    You haven&apos;t saved any {filter}s. Try another tab.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {visible.map((item) => (
                    <SavedTile key={item.id} item={item} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Wardrobe
