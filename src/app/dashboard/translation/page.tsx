import { TranslationPanel } from '@/components/dashboard/TranslationPanel'

export default function TranslationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Translation Workspace</h1>
        <p className="text-gray-400 mt-1">Translate text in real‑time with AI.</p>
      </div>
      <TranslationPanel />
    </div>
  )
}