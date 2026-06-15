'use client'

import Link from 'next/link'
import { ArrowLeft, Book, Code, Rocket, Wrench } from 'lucide-react'

const docSections = [
  {
    icon: Rocket,
    title: 'Getting Started',
    description: 'Quick start guides and tutorials',
    links: ['Quick Start Guide', 'Authentication', 'Making Your First Request']
  },
  {
    icon: Code,
    title: 'API Reference',
    description: 'Complete API documentation',
    links: ['Translation API', 'Speech API', 'Document API', 'Webhooks']
  },
  {
    icon: Book,
    title: 'Guides',
    description: 'In-depth guides and best practices',
    links: ['Error Handling', 'Rate Limiting', 'Batch Processing']
  },
  {
    icon: Wrench,
    title: 'SDKs & Tools',
    description: 'Libraries and development tools',
    links: ['JavaScript SDK', 'Python SDK', 'CLI Tool', 'Postman Collection']
  }
]

export default function DocumentationPage() {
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
        Documentation
      </h1>
      <p className="text-xl text-gray-400 mb-12">
        Everything you need to integrate LinguaAI into your applications.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {docSections.map((section) => (
          <div key={section.title} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <section.icon className="h-8 w-8 text-indigo-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">{section.title}</h2>
            <p className="text-gray-400 text-sm mb-4">{section.description}</p>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link}>
                  <Link 
                    href="#" 
                    className="text-indigo-400 hover:text-indigo-300 text-sm transition-colors"
                  >
                    {link} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}