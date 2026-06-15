'use client'

import Link from 'next/link'
import { ArrowLeft, Mic, Volume2, Radio } from 'lucide-react'

export default function SpeechAIPage() {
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
        <div className="inline-flex items-center justify-center p-3 bg-purple-500/10 rounded-lg mb-6">
          <Mic className="h-8 w-8 text-purple-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Speech AI
        </h1>
        <p className="text-xl text-gray-400 leading-relaxed">
          Convert speech to text and text to speech with state-of-the-art AI models. 
          Support for 98 languages with natural-sounding voices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            icon: Mic,
            title: 'Speech to Text',
            description: 'Real-time transcription with speaker diarization.'
          },
          {
            icon: Volume2,
            title: 'Text to Speech',
            description: 'Natural voices with custom voice cloning support.'
          },
          {
            icon: Radio,
            title: 'Live Streaming',
            description: 'Process live audio streams with minimal latency.'
          }
        ].map((feature) => (
          <div key={feature.title} className="p-6 rounded-xl border border-white/10 bg-white/5">
            <feature.icon className="h-6 w-6 text-purple-400 mb-4" />
            <h3 className="font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-invert max-w-none">
        <h2>Key Features</h2>
        <ul>
          <li>Real-time transcription in 98 languages</li>
          <li>Speaker diarization for multi-speaker audio</li>
          <li>Custom voice cloning and SSML support</li>
          <li>Noise reduction and audio enhancement</li>
          <li>Punctuation and formatting prediction</li>
          <li>Streaming API for live applications</li>
        </ul>

        <h2>Use Cases</h2>
        <ul>
          <li>Meeting transcription and notes</li>
          <li>Content creation and voiceovers</li>
          <li>Accessibility features</li>
          <li>Call center analytics</li>
          <li>Virtual assistants</li>
        </ul>
      </div>
    </div>
  )
}