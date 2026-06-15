'use client'

import Link from 'next/link'
import { ArrowLeft, Globe, Rocket, RefreshCw } from 'lucide-react'

export default function WebsiteLocalizationPage() {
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
        <div className="inline-flex items-center justify-center p-3 bg-cyan-500/10 rounded-lg mb-6">
          <Globe className="h-8 w-8 text-cyan-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Website Localization
        </h1>
        <p className="text-xl text-gray-400 leading-relaxed">
          Translate your entire website without changing a single line of code. 
          Our proxy-based solution delivers localized content instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            icon: Rocket,
            title: 'No-Code Setup',
            description: 'Deploy in minutes with a simple DNS change.'
          },
          {
            icon: RefreshCw,
            title: 'Auto-Sync',
            description: 'Automatically detect and translate new content.'
          },
          {
            icon: Globe,
            title: 'SEO Optimized',
            description: 'Proper hreflang tags and localized URLs for search engines.'
          }
        ].map((feature) => (
          <div key={feature.title} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <feature.icon className="h-6 w-6 text-cyan-400 mb-4" />
            <h3 className="font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-invert max-w-none">
        <h2>How It Works</h2>
        <ol>
          <li>Point your domain's DNS to our proxy servers</li>
          <li>Configure source and target languages in the dashboard</li>
          <li>Our AI automatically translates and serves localized content</li>
          <li>Monitor performance and make manual edits as needed</li>
        </ol>

        <h2>Key Features</h2>
        <ul>
          <li>Automatic content detection and translation</li>
          <li>Custom glossaries for brand terms</li>
          <li>Visual editor for manual corrections</li>
          <li>Multi-language support with language switcher</li>
          <li>CDN delivery for global performance</li>
          <li>Analytics on traffic by language</li>
        </ul>
      </div>
    </div>
  )
}