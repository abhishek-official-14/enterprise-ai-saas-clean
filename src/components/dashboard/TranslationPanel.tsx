'use client'
import { useState } from 'react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { Copy, ArrowLeftRight, Mic, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'

export const TranslationPanel = () => {
  const [source, setSource] = useState('')
  const [translated, setTranslated] = useState('')
  const [sourceLang, setSourceLang] = useState('English')
  const [targetLang, setTargetLang] = useState('Spanish')

  const mockTranslate = () => {
    // Mock translation logic
    setTranslated(`[${targetLang}] ${source} (translated)`)
  }

  const swapLanguages = () => {
    const temp = sourceLang
    setSourceLang(targetLang)
    setTargetLang(temp)
    setSource(translated)
    setTranslated('')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <GlassCard>
        <div className="flex justify-between items-center mb-4">
          <select
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
            className="bg-transparent border border-white/10 rounded px-2 py-1 text-sm"
          >
            <option>English</option><option>Spanish</option><option>French</option><option>German</option>
          </select>
          <span className="text-xs text-gray-500">{source.length}/5000</span>
        </div>
        <textarea
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="Enter text..."
          className="w-full bg-transparent border border-white/10 rounded-lg p-4 h-40 focus:outline-none focus:border-indigo-500/50 resize-none"
        />
        <div className="flex gap-2 mt-4">
          <Button variant="ghost" size="icon"><Mic className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4" onClick={() => setSource('')} /></Button>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex justify-between items-center mb-4">
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="bg-transparent border border-white/10 rounded px-2 py-1 text-sm"
          >
            <option>Spanish</option><option>English</option><option>French</option><option>German</option>
          </select>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={swapLanguages}>
              <ArrowLeftRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" disabled={!translated}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="w-full bg-white/5 border border-white/10 rounded-lg p-4 h-40 text-gray-300">
          {translated || <span className="text-gray-500 italic">Translation will appear here...</span>}
        </div>
        <Button onClick={mockTranslate} className="mt-4 w-full bg-indigo-600 hover:bg-indigo-500">
          Translate
        </Button>
      </GlassCard>
    </div>
  )
}