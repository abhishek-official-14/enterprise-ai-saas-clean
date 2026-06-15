'use client'
import { motion } from 'framer-motion'
import { requestTrend } from '@/data/dashboard'
import { ChartCard } from './ChartCard'

export const UsageChart = () => {
  const max = Math.max(...requestTrend.map(d => d.value))
  return (
    <ChartCard title="Request Volume (7 days)">
      <div className="h-40 flex items-end space-x-2">
        {requestTrend.map((data) => (
          <div key={data.name} className="flex-1 flex flex-col items-center justify-end h-full">
            <motion.div
              className="w-full bg-indigo-500/60 rounded-t-sm"
              initial={{ height: 0 }}
              whileInView={{ height: `${(data.value / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
            <span className="text-xs text-gray-500 mt-1">{data.name}</span>
          </div>
        ))}
      </div>
    </ChartCard>
  )
}