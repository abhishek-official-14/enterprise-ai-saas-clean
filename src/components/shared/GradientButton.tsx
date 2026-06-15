// 'use client'

// import { motion } from 'framer-motion'
// import { cn } from '@/lib/utils'

// interface GradientButtonProps {
//   children: React.ReactNode
//   className?: string
//   variant?: 'primary' | 'secondary' | 'accent'
//   size?: 'sm' | 'md' | 'lg'
//   onClick?: () => void
// }

// export const GradientButton = ({
//   children,
//   className,
//   variant = 'primary',
//   size = 'md',
//   onClick,
// }: GradientButtonProps) => {
//   const gradients = {
//     primary: 'from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500',
//     secondary: 'from-purple-500 to-pink-600',
//     accent: 'from-cyan-500 to-blue-600',
//   }

//   const sizes = {
//     sm: 'px-4 py-2 text-sm',
//     md: 'px-6 py-3 text-base',
//     lg: 'px-8 py-4 text-lg',
//   }

//   return (
//     <motion.button
//       whileHover={{ scale: 1.02 }}
//       whileTap={{ scale: 0.98 }}
//       className={cn(
//         'relative overflow-hidden rounded-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r',
//         gradients[variant],
//         sizes[size],
//         className
//       )}
//       onClick={onClick}
//     >
//       {children}
//     </motion.button>
//   )
// }




'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GradientButtonProps {
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
}

export const GradientButton = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  onClick,
}: GradientButtonProps) => {
  const gradients = {
    primary:
      'from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500',
    secondary: 'from-purple-500 to-pink-600',
    accent: 'from-cyan-500 to-blue-600',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'relative overflow-hidden rounded-lg font-semibold text-white transition-all duration-300 bg-gradient-to-r inline-flex items-center justify-center gap-2 whitespace-nowrap',
        gradients[variant],
        sizes[size],
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}