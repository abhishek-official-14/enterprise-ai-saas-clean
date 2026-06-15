'use client'
import { GlassCard } from '@/components/shared/GlassCard'
import { languageDistribution, requestTrend } from '@/data/dashboard'
import { motion } from 'framer-motion'

export default function AnalyticsPage() {
  const total = languageDistribution.reduce((acc, cur) => acc + cur.value, 0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-gray-400 mt-1">Deep insights into your language usage.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">Request Trends (7d)</h3>
          <div className="h-48 flex items-end space-x-2">
            {requestTrend.map((d) => (
              <div key={d.name} className="flex-1 flex flex-col items-center h-full">
                <motion.div
                  className="w-full bg-indigo-500/60 rounded-t-sm mt-auto"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(d.value / 7000) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <span className="text-xs text-gray-500 mt-1">{d.name}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">Language Distribution</h3>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 120 120" className="w-36 h-36">
              {languageDistribution.map((lang, i) => {
                const offset = languageDistribution.slice(0, i).reduce((a, b) => a + (b.value / total) * 360, 0)
                const angle = (lang.value / total) * 360
                return (
                  <motion.path
                    key={lang.name}
                    d={`M60,10 L60,0 A60,60 0 ${angle > 180 ? 1 : 0},1 ${60 + 60 * Math.sin((offset + angle) * Math.PI / 180)},${60 - 60 * Math.cos((offset + angle) * Math.PI / 180)} Z`}
                    fill={['#6366F1', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'][i]}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                  />
                )
              })}
            </svg>
            <div className="space-y-2 text-sm">
              {languageDistribution.map((lang, i) => (
                <div key={lang.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: ['#6366F1', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'][i] }} />
                  <span>{lang.name}</span>
                  <span className="text-gray-500">{lang.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}