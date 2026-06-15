import { trustedCompanies } from '@/data/landing'
import { Marquee } from '@/components/shared/Marquee'

export default function TrustedBy() {
  return (
    <section className="py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm text-gray-500 mb-8">
          TRUSTED BY INDUSTRY LEADERS
        </p>
        <Marquee items={trustedCompanies} />
      </div>
    </section>
  )
}