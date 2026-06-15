'use client'

import Link from 'next/link'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export default function StatusPage() {
  const services = [
    { name: 'Translation API', status: 'operational', uptime: '99.99%' },
    { name: 'Speech to Text', status: 'operational', uptime: '99.97%' },
    { name: 'Text to Speech', status: 'operational', uptime: '99.98%' },
    { name: 'Document Translation', status: 'operational', uptime: '99.95%' },
    { name: 'Website Localization', status: 'operational', uptime: '99.99%' },
    { name: 'API Gateway', status: 'operational', uptime: '100%' },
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

      <div className="flex items-center gap-4 mb-12">
        <CheckCircle className="h-8 w-8 text-emerald-400" />
        <div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            All Systems Operational
          </h1>
          <p className="text-gray-400 mt-2">Last updated: Just now</p>
        </div>
      </div>

      <div className="space-y-4">
        {services.map((service) => (
          <div key={service.name} className="flex justify-between items-center p-4 rounded-xl border border-white/10 bg-white/5">
            <span className="font-medium">{service.name}</span>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">{service.uptime} uptime</span>
              <span className="flex items-center gap-2 text-emerald-400 text-sm">
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                {service.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}