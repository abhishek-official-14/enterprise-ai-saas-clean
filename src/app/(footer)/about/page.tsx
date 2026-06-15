'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { value: '15,000+', label: 'Customers' },
    { value: '145+', label: 'Languages' },
    { value: '2.4B+', label: 'Monthly Translations' },
    { value: '99.9%', label: 'Uptime' },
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

      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          About LinguaAI
        </h1>
        <p className="text-xl text-gray-400 leading-relaxed mb-8">
          We're on a mission to break down language barriers and enable seamless 
          global communication for every business.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-2xl font-bold text-indigo-400 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="prose prose-invert max-w-none">
        <h2>Our Story</h2>
        <p>
          Founded in 2023, LinguaAI emerged from a simple observation: language should 
          never be a barrier to great ideas. Our team of AI researchers, linguists, and 
          engineers has built the most advanced language infrastructure platform for the 
          modern enterprise.
        </p>

        <h2>Our Values</h2>
        <ul>
          <li><strong>Innovation First:</strong> We push the boundaries of what's possible with AI and language.</li>
          <li><strong>Customer Obsessed:</strong> Every feature we build starts with customer needs.</li>
          <li><strong>Privacy by Default:</strong> We never compromise on data security.</li>
          <li><strong>Global Mindset:</strong> Our team spans 15 countries and speaks 30+ languages.</li>
        </ul>
      </div>
    </div>
  )
}