// 'use client'

// import { motion } from 'framer-motion'
// import { ArrowRight } from 'lucide-react'
// import { GradientButton } from '@/components/shared/GradientButton'
// import { FadeInView } from '@/components/shared/FadeInView'

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent" />
      
//       <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
//         <FadeInView>
//           <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-8">
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
//               Global Communication,
//             </span>
//             <br />
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
//               Instantly
//             </span>
//           </h1>
//         </FadeInView>

//         <FadeInView delay={0.2}>
//           <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
//             AI‑powered language infrastructure for enterprises. Translate, transcribe,
//             and localize at scale with millisecond latency and human‑level accuracy.
//           </p>
//         </FadeInView>

//         <FadeInView delay={0.4}>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
//             <GradientButton size="lg" className="group">
//               Start Free Trial
//               <ArrowRight className="ml-2 h-5 w-5 inline" />
//             </GradientButton>
//             <GradientButton size="lg" variant="secondary">
//               View API Docs
//             </GradientButton>
//           </div>
//         </FadeInView>
//       </div>
//     </section>
//   )
// }








'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { GradientButton } from '@/components/shared/GradientButton'
import { FadeInView } from '@/components/shared/FadeInView'

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <FadeInView>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
              Global Communication,
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Instantly
            </span>
          </h1>
        </FadeInView>

        <FadeInView delay={0.2}>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            AI-powered language infrastructure for enterprises. Translate,
            transcribe, and localize at scale with millisecond latency and
            human-level accuracy.
          </p>
        </FadeInView>

        <FadeInView delay={0.4}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <GradientButton size="lg" className="group">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5 inline" />
            </GradientButton>

            <GradientButton size="lg" variant="secondary">
              View API Docs
            </GradientButton>
          </div>
        </FadeInView>
      </div>
    </section>
  )
}