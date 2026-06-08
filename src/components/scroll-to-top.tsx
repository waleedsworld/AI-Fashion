import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { ArrowUp } from "lucide-react"

/**
 * Resets the scroll position to the top whenever the route changes so that
 * navigating between pages always starts you at the top, and renders a
 * floating "back to top" button once the visitor has scrolled down a bit.
 */
export function ScrollToTop() {
  const { pathname } = useLocation()
  const [isVisible, setIsVisible] = useState(false)

  // Jump to top on every route change.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [pathname])

  // Toggle the floating button based on scroll depth.
  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400)
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <button
      type="button"
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-fashion-accent text-white shadow-lg transition-all duration-300 motion-reduce:transition-none hover:scale-110 focus:outline-none focus:ring-2 focus:ring-fashion-accent/50 ${
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}
