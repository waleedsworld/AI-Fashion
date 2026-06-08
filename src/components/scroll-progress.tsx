import { useEffect, useState } from "react"

/**
 * A slim reading-progress bar fixed to the very top of the viewport.
 * Gold-to-taupe gradient that tracks scroll depth — a subtle premium cue.
 */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const scrollTop = window.scrollY
      const height =
        document.documentElement.scrollHeight - window.innerHeight
      const pct = height > 0 ? Math.min(1, Math.max(0, scrollTop / height)) : 0
      setProgress(pct)
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
      style={{
        transform: `scaleX(${progress})`,
        background:
          "linear-gradient(90deg, #9B8D7A 0%, #D4AF37 60%, #B79452 100%)",
        transition: "transform 90ms linear",
        willChange: "transform",
      }}
    />
  )
}
