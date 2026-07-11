
import { ButtonCustom } from "./ui/button-custom"
import { ArrowRight, Sparkles, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"

/**
 * Hero — Variant B (A/B challenger).
 *
 * Distinct from the control (`hero-section.tsx`) on all three axes the
 * experiment isolates:
 *   - Headline: benefit-led "Your personal stylist, powered by AI" vs. the
 *     control's brand-led "Elevate Your Style with AI".
 *   - Layout: asymmetric two-column (copy + social-proof card) vs. the
 *     control's centered single column.
 *   - CTA: single high-emphasis primary action + a low-friction text link,
 *     vs. the control's two competing equal-weight buttons.
 *
 * Rendered only when the URL carries `?variant=b` (see `use-variant`).
 */
export function HeroSectionB() {
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-noise opacity-50 mix-blend-soft-light pointer-events-none"></div>
      <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-fashion-gold/10 blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-fashion-accent/10 blur-3xl"></div>

      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left column — copy + CTA */}
          <div className="text-center lg:text-left">
            <div className="mb-8 inline-flex items-center gap-1.5 rounded-full bg-fashion-light px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-fashion-gold" />
              <span className="text-xs font-medium text-fashion-accent">Your AI stylist is ready</span>
            </div>

            <h1 className="fashion-heading animate-fade-up text-4xl sm:text-5xl md:text-6xl mb-6 leading-[1.1]">
              Your personal stylist,
              <span className="relative ml-2">
                <span className="relative z-10 text-fashion-accent">powered by AI</span>
                <span className="absolute bottom-1 left-0 z-0 h-3 w-full bg-fashion-gold/25"></span>
              </span>
            </h1>

            <p className="fashion-subheading animate-fade-up [--delay:100ms] mx-auto lg:mx-0 mt-6 max-w-xl text-base sm:text-lg normal-case">
              Stop guessing what to wear. Get outfit recommendations, colour matching and
              styling advice built around your body, your wardrobe and your taste.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 animate-fade-up [--delay:200ms]">
              <ButtonCustom
                size="xl"
                className="group rounded-full w-full sm:w-auto shadow-elegant"
                variant="accent"
                onClick={() => navigate("/style-advice")}
              >
                <span>Style me now</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ButtonCustom>

              <button
                onClick={() => navigate("/profile")}
                className="text-sm font-medium text-fashion-text/70 underline-offset-4 transition-colors hover:text-fashion-accent hover:underline"
              >
                or build your style profile first
              </button>
            </div>
          </div>

          {/* Right column — social-proof card */}
          <div className="animate-fade-up [--delay:150ms]">
            <div className="glass-card mx-auto max-w-sm p-8">
              <div className="flex items-center gap-1 text-fashion-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 font-serif text-lg leading-relaxed text-fashion-text">
                &ldquo;It&rsquo;s like having a stylist in my pocket. I finally know what
                actually suits me.&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-fashion-dark/10 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fashion-accent/15 text-sm font-semibold text-fashion-accent">
                  AI
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-fashion-text">Personalised for you</p>
                  <p className="text-xs text-fashion-text/60">Tailored to body type &amp; preferences</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
