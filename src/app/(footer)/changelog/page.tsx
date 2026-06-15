'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function ChangelogPage() {
  const changes = [
    {
      version: 'v2.4.0',
      date: '2025-06-12',
      changes: [
        'Added custom voice cloning for Text-to-Speech',
        'Improved translation accuracy for Asian language pairs',
        'New analytics dashboard with export functionality',
        'Bug fixes and performance improvements'
      ]
    },
    {
      version: 'v2.3.0',
      date: '2025-05-28',
      changes: [
        'Introduced batch document translation',
        'Added support for 15 new languages',
        'New API endpoints for glossary management',
        'Enhanced security with API key rotation'
      ]
    },
    {
      version: 'v2.2.0',
      date: '2025-05-10',
      changes: [
        'Real-time speech translation now available',
        'Improved OCR accuracy for scanned documents',
        'New team collaboration features',
        'Performance optimization for large files'
      ]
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

      <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Changelog
      </h1>
      <p className="text-xl text-gray-400 mb-12">
        Track updates and improvements to the LinguaAI platform.
      </p>

      <div className="space-y-8">
        {changes.map((release) => (
          <div key={release.version} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-mono">
                {release.version}
              </span>
              <span className="text-sm text-gray-500">{release.date}</span>
            </div>
            <ul className="space-y-2">
              {release.changes.map((change) => (
                <li key={change} className="text-gray-400 text-sm flex items-start gap-2">
                  <span className="text-indigo-400 mt-1">•</span>
                  {change}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}