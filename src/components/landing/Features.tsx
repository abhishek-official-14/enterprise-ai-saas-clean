import { features } from '@/data/landing'
import { FadeInView } from '@/components/shared/FadeInView'
import { GlassCard } from '@/components/shared/GlassCard'
import { Brain, Shield, Zap, Globe, BarChart3, Languages } from 'lucide-react'

const iconMap = {
  Brain,
  Shield,
  Zap,
  Globe,
  BarChart3,
  Languages,
}

export default function Features() {
  return (
    <section className="py-24 bg-surface/20">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInView className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for Scale, Designed for Speed
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Enterprise‑grade features that make global communication seamless.
          </p>
        </FadeInView>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = iconMap[feat.icon as keyof typeof iconMap]
            return (
              <FadeInView key={feat.title} delay={idx * 0.1}>
                <GlassCard className="h-full">
                  <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400 w-fit mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feat.title}</h3>
                  <p className="text-gray-400 text-sm">{feat.description}</p>
                </GlassCard>
              </FadeInView>
            )
          })}
        </div>
      </div>
    </section>
  )
}