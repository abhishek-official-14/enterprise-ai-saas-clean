'use client'
import { GlassCard } from '@/components/shared/GlassCard'
import { motion } from 'framer-motion'

interface ChartCardProps {
  title: string
  children: React.ReactNode
}

export const ChartCard = ({ title, children }: ChartCardProps) => {
  return (
    <GlassCard>
      <h3 className="text-sm font-semibold text-gray-300 mb-4">{title}</h3>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.div>
    </GlassCard>
  )
}