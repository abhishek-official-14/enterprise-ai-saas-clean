'use client'

import { motion } from 'framer-motion'

interface MarqueeProps {
  items: { name: string; logo: string }[]
  direction?: 'left' | 'right'
}

export const Marquee = ({ items, direction = 'left' }: MarqueeProps) => {
  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex space-x-16 whitespace-nowrap"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 20,
            ease: 'linear',
          },
        }}
      >
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="inline-flex items-center space-x-2 px-4 py-2">
            <div className="h-8 w-8 rounded bg-white/10 flex items-center justify-center text-sm font-bold">
              {item.logo}
            </div>
            <span className="text-sm text-gray-400">{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}