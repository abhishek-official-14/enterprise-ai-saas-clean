import { GradientButton } from '@/components/shared/GradientButton'
import { FadeInView } from '@/components/shared/FadeInView'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <FadeInView>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to break language barriers?
          </h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            Join 15,000+ companies that trust LinguaAI for their global communication
            needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GradientButton size="lg">
              Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </GradientButton>
            <GradientButton size="lg" variant="secondary">
              Talk to Sales
            </GradientButton>
          </div>
        </FadeInView>
      </div>
    </section>
  )
}