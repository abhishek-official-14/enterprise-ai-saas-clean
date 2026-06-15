'use client'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { Copy, Terminal } from 'lucide-react'

export const ApiPlayground = () => {
  const sampleCode = `curl -X POST https://api.linguaai.com/v1/translate \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"text": "Hello", "target": "es"}'`

  return (
    <div className="space-y-6">
      <GlassCard>
        <h3 className="text-lg font-semibold mb-4">API Playground</h3>
        <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-gray-300 overflow-x-auto">
          <pre>{sampleCode}</pre>
        </div>
        <div className="flex gap-2 mt-4">
          <Button variant="outline" size="sm">
            <Copy className="h-4 w-4 mr-2" /> Copy
          </Button>
          <Button size="sm" className="bg-indigo-600">
            <Terminal className="h-4 w-4 mr-2" /> Run
          </Button>
        </div>
      </GlassCard>
    </div>
  )
}