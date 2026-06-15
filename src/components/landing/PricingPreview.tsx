import { pricingPlans } from '@/data/landing'
import { FadeInView } from '@/components/shared/FadeInView'
import { GlassCard } from '@/components/shared/GlassCard'
import { GradientButton } from '@/components/shared/GradientButton'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

export default function PricingPreview() {
  return (
    <section id="pricing" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInView className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Start free and scale as you grow. No hidden fees.
          </p>
        </FadeInView>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, idx) => (
            <FadeInView key={plan.name} delay={idx * 0.1}>
              <GlassCard
                className={cn('h-full flex flex-col', {
                  'border-indigo-500/30 shadow-lg shadow-indigo-500/10': plan.highlighted,
                })}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold">
                    {plan.price}
                    {plan.price !== 'Custom' && (
                      <span className="text-lg font-normal text-gray-400">/mo</span>
                    )}
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-300">
                      <Check className="h-4 w-4 text-indigo-400 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <GradientButton
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  className="w-full mt-auto"
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </GradientButton>
              </GlassCard>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  )
}