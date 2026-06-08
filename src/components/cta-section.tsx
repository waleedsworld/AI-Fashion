
import { ButtonCustom } from "./ui/button-custom"
import { ArrowRight, Sparkles } from "lucide-react"
import { useNavigate } from "react-router-dom"

export function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-fashion-light to-white px-6 py-16 text-center shadow-elegant sm:px-12">
          {/* Atmospheric glow */}
          <div className="aurora" aria-hidden="true">
            <span></span>
            <span></span>
          </div>

          <div className="relative z-10">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-fashion-accent/15 to-fashion-gold/20 ring-1 ring-fashion-accent/15 animate-float-soft">
              <Sparkles className="h-6 w-6 text-fashion-accent" />
            </div>

            <h2 className="fashion-heading text-3xl sm:text-4xl mb-4">Ready to Transform Your Style?</h2>
            <p className="mx-auto max-w-xl text-fashion-text/70">
              Create your personalized style profile and get AI-powered fashion recommendations today
            </p>

            <div className="mt-10">
              <ButtonCustom
                size="xl"
                className="group btn-glow rounded-full"
                variant="accent"
                onClick={() => navigate("/style-advice")}
              >
                <span>Get Started Now</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ButtonCustom>
            </div>

            <p className="mt-6 text-sm text-fashion-text/60">
              Personalized style advice awaits.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
