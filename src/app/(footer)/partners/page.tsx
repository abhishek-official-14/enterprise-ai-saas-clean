'use client'

import Link from 'next/link'
import { ArrowLeft, Handshake, Zap, Users, Globe } from 'lucide-react'

export default function PartnersPage() {
  const partnerTypes = [
    {
      icon: Zap,
      title: 'Technology Partners',
      description: 'Integrate LinguaAI with your platform to add translation capabilities.',
      benefits: ['API integration support', 'Co-marketing opportunities', 'Revenue sharing']
    },
    {
      icon: Users,
      title: 'Solution Partners',
      description: 'Build solutions for clients using LinguaAI technology.',
      benefits: ['Partner training & certification', 'Lead sharing', 'Priority support']
    },
    {
      icon: Globe,
      title: 'Reseller Partners',
      description: 'Sell LinguaAI to your existing customer base.',
      benefits: ['Competitive margins', 'Sales training', 'Marketing materials']
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Link 
        href="/" 
        className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Home
      </Link>

      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Partner Program
        </h1>
        <p className="text-xl text-gray-400">
          Join our partner ecosystem and grow your business with enterprise language AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {partnerTypes.map((type) => (
          <div key={type.title} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <type.icon className="h-8 w-8 text-indigo-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">{type.title}</h3>
            <p className="text-gray-400 text-sm mb-4">{type.description}</p>
            <ul className="space-y-2">
              {type.benefits.map((benefit) => (
                <li key={benefit} className="text-sm text-gray-500 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="text-center p-8 rounded-xl border border-white/10 bg-white/5">
        <Handshake className="h-12 w-12 text-indigo-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Become a Partner</h2>
        <p className="text-gray-400 mb-6">
          Ready to grow together? Apply to our partner program today.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors"
        >
          Apply Now
        </Link>
      </div>
    </div>
  )
}