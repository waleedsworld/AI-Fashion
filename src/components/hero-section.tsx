
import { ButtonCustom } from "./ui/button-custom"
import { ChevronRight, Wand2, Sparkles, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"

export function HeroSection() {
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-28">
      {/* Atmospheric background */}
      <div className="absolute inset-0 bg-noise opacity-50 mix-blend-soft-light pointer-events-none"></div>
      <div className="aurora" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 inline-flex animate-fade-up animate-badge-pulse items-center gap-2 rounded-full border border-fashion-accent/25 bg-white/70 px-4 py-1.5 shadow-soft backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-fashion-gold" />
            <span className="text-xs font-medium tracking-wide text-fashion-accent">AI-Powered Fashion Recommendations</span>
          </div>

          <h1 className="fashion-heading animate-fade-up text-4xl leading-[1.1] sm:text-5xl md:text-6xl mb-6">
            Elevate Your Style with
            <span className="accent-underline">
              <span className="ml-2 mr-1 text-gradient-gold">AI</span>
            </span>
            Fashion Expertise
          </h1>

          <p className="animate-fade-up [--delay:100ms] mx-auto mt-6 max-w-2xl text-base leading-relaxed text-fashion-text/70 sm:text-lg">
            Discover personalized outfit recommendations, style advice, and fashion insights tailored specifically to your preferences and body type.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up [--delay:200ms]">
            <ButtonCustom
              size="xl"
              className="group btn-glow rounded-full w-full sm:w-auto"
              variant="accent"
              onClick={() => navigate("/style-advice")}
            >
              <span>Get Style Recommendations</span>
              <Wand2 className="ml-2 h-4 w-4 transition-transform group-hover:rotate-12" />
            </ButtonCustom>

            <ButtonCustom
              size="xl"
              className="group rounded-full w-full sm:w-auto"
              variant="outline"
              onClick={() => navigate("/profile")}
            >
              <span>Create Style Profile</span>
              <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ButtonCustom>
          </div>

          {/* Trust row */}
          <div className="mt-12 flex animate-fade-up [--delay:300ms] flex-col items-center justify-center gap-4 text-fashion-text/60 sm:flex-row sm:gap-8">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-fashion-gold text-fashion-gold" />
                ))}
              </div>
              <span className="text-xs font-medium">Loved by style enthusiasts</span>
            </div>
            <div className="hidden h-4 w-px bg-fashion-dark/15 sm:block"></div>
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-fashion-accent" />
              <span>Personalized in seconds</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
