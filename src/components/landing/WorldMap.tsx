'use client'
import { motion } from 'framer-motion'

// Simple SVG world map with glowing dots for languages
const languagesDots = [
  { cx: 200, cy: 100, lang: 'English' },
  { cx: 180, cy: 140, lang: 'Spanish' },
  { cx: 250, cy: 80, lang: 'French' },
  { cx: 400, cy: 120, lang: 'Chinese' },
  { cx: 380, cy: 60, lang: 'Japanese' },
  { cx: 350, cy: 180, lang: 'Arabic' },
  { cx: 150, cy: 200, lang: 'Portuguese' },
  { cx: 450, cy: 90, lang: 'Korean' },
  { cx: 100, cy: 50, lang: 'Russian' },
  { cx: 300, cy: 40, lang: 'German' },
]

export default function WorldMap() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Speak to the World in 145+ Languages
        </h2>
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
          Our neural models understand nuances across cultures, dialects, and
          industries.
        </p>
        <div className="relative mx-auto max-w-2xl">
          <svg viewBox="0 0 600 300" className="w-full h-auto opacity-70">
            <path
              d="M50,200 Q200,50 350,150 T550,100"
              fill="none"
              stroke="rgba(99,102,241,0.2)"
              strokeWidth="2"
            />
            <path
              d="M0,250 Q150,150 300,200 T600,180"
              fill="none"
              stroke="rgba(139,92,246,0.15)"
              strokeWidth="2"
            />
            {languagesDots.map((dot, idx) => (
              <motion.circle
                key={dot.lang}
                cx={dot.cx}
                cy={dot.cy}
                r={6}
                fill="rgba(99,102,241,0.8)"
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ delay: idx * 0.2, duration: 2, repeat: Infinity }}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-7xl font-bold text-white/5 select-none">🌐</p>
          </div>
        </div>
      </div>
    </section>
  )
}