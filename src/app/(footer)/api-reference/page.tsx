'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function APIReferencePage() {
  const endpoints = [
    {
      method: 'POST',
      path: '/v1/translate',
      description: 'Translate text between languages'
    },
    {
      method: 'POST',
      path: '/v1/detect',
      description: 'Detect the language of text'
    },
    {
      method: 'POST',
      path: '/v1/speech-to-text',
      description: 'Convert audio to text'
    },
    {
      method: 'POST',
      path: '/v1/text-to-speech',
      description: 'Convert text to speech audio'
    },
    {
      method: 'GET',
      path: '/v1/languages',
      description: 'List supported languages'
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
        API Reference
      </h1>
      <p className="text-xl text-gray-400 mb-12">
        Complete reference for the LinguaAI REST API.
      </p>

      <div className="space-y-4">
        {endpoints.map((endpoint) => (
          <div key={endpoint.path} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <div className="flex items-center gap-4 mb-2">
              <span className={`px-3 py-1 rounded text-xs font-mono font-bold ${
                endpoint.method === 'GET' 
                  ? 'bg-emerald-500/10 text-emerald-400' 
                  : 'bg-indigo-500/10 text-indigo-400'
              }`}>
                {endpoint.method}
              </span>
              <code className="text-gray-300 font-mono">{endpoint.path}</code>
            </div>
            <p className="text-gray-400 text-sm">{endpoint.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 rounded-xl border border-white/10 bg-[#0a0a0a]">
        <h3 className="font-semibold mb-4">Authentication</h3>
        <pre className="text-sm text-gray-300 overflow-x-auto">
          <code>{`curl -H "Authorization: Bearer YOUR_API_KEY" \\
     https://api.linguaai.com/v1/translate`}</code>
        </pre>
      </div>
    </div>
  )
}