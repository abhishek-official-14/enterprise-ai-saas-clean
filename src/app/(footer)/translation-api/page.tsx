'use client'

import Link from 'next/link'
import { ArrowLeft, Zap, Globe, Shield, Code } from 'lucide-react'

export default function TranslationAPIPage() {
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
        <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-lg mb-6">
          <Globe className="h-8 w-8 text-indigo-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Translation API
        </h1>
        <p className="text-xl text-gray-400 leading-relaxed">
          Power your applications with enterprise-grade translation capabilities. 
          Our REST and GraphQL APIs deliver human-quality translations in milliseconds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            icon: Zap,
            title: 'Real-time Translation',
            description: 'Sub-100ms latency for instant results at any scale.'
          },
          {
            icon: Shield,
            title: 'Enterprise Security',
            description: 'End-to-end encryption with SOC 2 Type II certification.'
          },
          {
            icon: Code,
            title: 'Developer First',
            description: 'Clean REST and GraphQL APIs with comprehensive SDKs.'
          }
        ].map((feature) => (
          <div key={feature.title} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <feature.icon className="h-6 w-6 text-indigo-400 mb-4" />
            <h3 className="font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-invert max-w-none">
        <h2>Key Features</h2>
        <ul>
          <li>Support for 145+ languages and 10,000+ language pairs</li>
          <li>Batch translation processing with custom glossaries</li>
          <li>Automatic language detection</li>
          <li>HTML/XML tag preservation</li>
          <li>Custom model training for domain-specific terminology</li>
          <li>Webhook integration for async translations</li>
        </ul>

        <h2>Pricing</h2>
        <p>
          Start with 10,000 free characters per month. Pro plans start at $299/month 
          with volume discounts available for enterprise customers.
        </p>
      </div>
    </div>
  )
}