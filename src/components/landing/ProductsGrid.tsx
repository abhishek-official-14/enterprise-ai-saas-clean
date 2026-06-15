import { products } from '@/data/landing'
import { FadeInView } from '@/components/shared/FadeInView'
import { GlassCard } from '@/components/shared/GlassCard'
import { MessageSquare, Mic, Volume2, Scan, Globe, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

const iconMap = {
  MessageSquare,
  Mic,
  Volume2,
  Scan,
  Globe,
  FileText,
}

export default function ProductsGrid() {
  return (
    <section id="products" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInView className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            One Platform, Every Language Task
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From real‑time chat translation to document localization, our API‑first
            products cover every touchpoint.
          </p>
        </FadeInView>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, idx) => {
            const Icon = iconMap[product.icon as keyof typeof iconMap]
            return (
              <FadeInView key={product.title} delay={idx * 0.1}>
                <GlassCard className="h-full">
                  <div className={cn('p-3 rounded-lg w-fit mb-4', {
                    'bg-indigo-500/10 text-indigo-400': product.color === 'indigo',
                    'bg-purple-500/10 text-purple-400': product.color === 'purple',
                    'bg-cyan-500/10 text-cyan-400': product.color === 'cyan',
                    'bg-emerald-500/10 text-emerald-400': product.color === 'emerald',
                    'bg-amber-500/10 text-amber-400': product.color === 'amber',
                    'bg-rose-500/10 text-rose-400': product.color === 'rose',
                  })}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                  <p className="text-gray-400 text-sm">{product.description}</p>
                </GlassCard>
              </FadeInView>
            )
          })}
        </div>
      </div>
    </section>
  )
}