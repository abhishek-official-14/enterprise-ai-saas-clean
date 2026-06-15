import { ApiPlayground } from '@/components/dashboard/ApiPlayground'
import { GlassCard } from '@/components/shared/GlassCard'
import { Key, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ApiPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">API Management</h1>
        <p className="text-gray-400 mt-1">Manage keys and explore the API.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">API Keys</h3>
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg mb-3">
            <div className="flex items-center gap-2">
              <Key className="h-4 w-4 text-indigo-400" />
              <span className="text-sm font-mono">sk_live_••••••••••••••••</span>
            </div>
            <Button variant="ghost" size="icon">
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <Button size="sm">Create new key</Button>
        </GlassCard>
        <GlassCard>
          <h3 className="text-lg font-semibold mb-4">Rate Limits</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Requests / min</span>
              <span className="text-emerald-400">600 / 1000</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full">
              <div className="h-2 w-3/5 bg-indigo-500 rounded-full" />
            </div>
          </div>
        </GlassCard>
      </div>
      <ApiPlayground />
    </div>
  )
}