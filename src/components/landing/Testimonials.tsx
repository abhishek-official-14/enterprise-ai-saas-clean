import { testimonials } from '@/data/landing'
import { FadeInView } from '@/components/shared/FadeInView'
import { GlassCard } from '@/components/shared/GlassCard'
import Image from 'next/image'

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInView className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by Global Teams
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            See why enterprises choose LinguaAI for mission‑critical communication.
          </p>
        </FadeInView>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <FadeInView key={t.author} delay={idx * 0.1}>
              <GlassCard className="h-full flex flex-col">
                <div className="mb-4 text-indigo-400 text-2xl">“</div>
                <p className="text-gray-300 flex-1 mb-6">{t.quote}</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="h-10 w-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-sm font-bold">
                    {t.author.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold">{t.author}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  )
}