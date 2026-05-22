import { cn } from "@/lib/utils"
import { Heart, ArrowUpRight } from "lucide-react"
import { toast } from "sonner"
import { useWardrobe, slugify } from "@/hooks/useWardrobe"

interface OutfitCardProps {
  image: string
  title: string
  description: string
  className?: string
  tags?: string[]
  style?: React.CSSProperties
  /** Optional explicit id; falls back to a slug of the title. */
  id?: string
}

export function OutfitCard({ image, title, description, className, tags, style, id }: OutfitCardProps) {
  const { isSaved, toggle } = useWardrobe()
  const itemId = id ?? `outfit-${slugify(title)}`
  const liked = isSaved(itemId)

  const handleToggle = () => {
    const nowSaved = toggle({ id: itemId, type: "outfit", image, title, description, tags })
    toast.success(
      nowSaved
        ? `Saved "${title}" to your wardrobe`
        : `Removed "${title}" from your wardrobe`,
    )
  }

  return (
    <div
      style={style}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-fashion-light shine",
        "border border-white/40 shadow-soft",
        "transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elegant hover:border-fashion-accent/30",
        className
      )}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        {/* Gradient scrim for legibility + depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-fashion-text/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"></div>

        {/* Hover "view" affordance */}
        <div className="absolute bottom-3 left-3 flex translate-y-2 items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-fashion-text opacity-0 shadow-soft backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View look <ArrowUpRight className="h-3 w-3" />
        </div>
      </div>

      <button
        onClick={handleToggle}
        aria-label={liked ? `Remove ${title} from wardrobe` : `Save ${title} to wardrobe`}
        aria-pressed={liked}
        className="absolute right-3 top-3 z-10 rounded-full p-2 glass-effect shadow-soft transition-all duration-300 hover:scale-110 active:scale-90"
      >
        <Heart
          className={cn(
            "h-5 w-5 transition-all duration-300",
            liked ? "scale-110 fill-red-500 text-red-500" : "text-fashion-text/70"
          )}
        />
      </button>

      <div className="p-5">
        <h3 className="fashion-heading text-lg transition-colors group-hover:text-fashion-accent">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-fashion-text/70">{description}</p>

        {tags && tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
