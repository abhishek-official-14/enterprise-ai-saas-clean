// 'use client'
// import { useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import Link from 'next/link'
// import { Menu, X } from 'lucide-react'
// import { useScrollPosition } from '@/hooks/useScrollPosition'
// import { GradientButton } from '@/components/shared/GradientButton'
// import { cn } from '@/lib/utils'

// const navLinks = [
//   { label: 'Solutions', href: '#solutions' },
//   { label: 'Products', href: '#products' },
//   { label: 'Pricing', href: '#pricing' },
//   { label: 'Resources', href: '#resources' },
//   { label: 'Blog', href: '#blog' },
//   { label: 'Contact', href: '#contact' },
// ]

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false)
//   const scrollY = useScrollPosition()
//   const scrolled = scrollY > 50

//   return (
//     <motion.header
//       className={cn(
//         'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
//         scrolled
//           ? 'bg-background/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-indigo-500/5'
//           : 'bg-transparent'
//       )}
//     >
//       <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//         <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
//           LinguaAI
//         </Link>

//         {/* Desktop Nav */}
//         <div className="hidden lg:flex items-center space-x-8">
//           {navLinks.map((link) => (
//             <Link
//               key={link.label}
//               href={link.href}
//               className="text-sm text-gray-300 hover:text-white transition-colors"
//             >
//               {link.label}
//             </Link>
//           ))}
//         </div>

//         <div className="hidden lg:flex items-center space-x-4">
//           <Link href="/dashboard" className="text-sm text-gray-300 hover:text-white">
//             Sign In
//           </Link>
//           <Link href="/dashboard">
//             <GradientButton size="sm">Get Started</GradientButton>
//           </Link>
//         </div>

//         {/* Mobile menu button */}
//         <button
//           className="lg:hidden text-white"
//           onClick={() => setMobileOpen(!mobileOpen)}
//         >
//           {mobileOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </nav>

//       {/* Mobile menu */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             className="lg:hidden bg-surface/95 backdrop-blur-md border-b border-white/10 overflow-hidden"
//           >
//             <div className="px-6 py-4 space-y-3">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.label}
//                   href={link.href}
//                   className="block text-gray-300 hover:text-white"
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   {link.label}
//                 </Link>
//               ))}
//               <div className="pt-4 flex flex-col space-y-3">
//                 <Link href="/dashboard" className="text-sm text-gray-300">
//                   Sign In
//                 </Link>
//                 <Link href="/dashboard">
//                   <GradientButton size="sm" className="w-full">
//                     Get Started
//                   </GradientButton>
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.header>
//   )
// }












'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { GradientButton } from '@/components/shared/GradientButton'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Products', href: '#products' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrollY = useScrollPosition()
  const scrolled = scrollY > 50

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#030712]/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-indigo-500/5'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          LinguaAI
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center space-x-4">
          <Link href="/login" className="text-sm text-gray-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link href="/signup">
            <GradientButton size="sm">Get Started</GradientButton>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#111827]/95 backdrop-blur-md border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-gray-300 hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col space-y-3 border-t border-white/10">
                <Link 
                  href="/login" 
                  className="text-sm text-gray-300 hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </Link>
                <Link 
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                >
                  <GradientButton size="sm" className="w-full">
                    Get Started
                  </GradientButton>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}