import { FadeInView } from '@/components/shared/FadeInView'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'

const stats = [
  { value: 145, suffix: '+', label: 'Languages Supported' },
  { value: 2400, suffix: 'M+', label: 'Monthly Requests' },
  { value: 15000, suffix: '+', label: 'Active Companies' },
  { value: 98.7, suffix: '%', label: 'Accuracy Rate' },
]

export default function Stats() {
  return (
    <section className="py-24 bg-[#111827]/30">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <FadeInView key={stat.label} className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
            </div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </FadeInView>
        ))}
      </div>
    </section>
  )
}