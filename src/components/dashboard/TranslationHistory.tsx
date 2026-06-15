import { translationHistory } from '@/data/dashboard'
import { GlassCard } from '@/components/shared/GlassCard'
import { ArrowRight, Clock } from 'lucide-react'

export const TranslationHistory = () => {
  return (
    <GlassCard>
      <h3 className="text-sm font-semibold text-gray-300 mb-4">Recent Translations</h3>
      <div className="space-y-4">
        {translationHistory.map((item) => (
          <div key={item.id} className="flex items-center gap-3 text-sm border-b border-white/5 pb-3 last:border-0">
            <div className="flex-1">
              <p className="text-gray-400 text-xs">{item.sourceLang} → {item.targetLang}</p>
              <p className="truncate max-w-[150px]">{item.sourceText}</p>
            </div>
            <ArrowRight className="h-4 w-4 text-gray-500" />
            <div className="flex-1">
              <p className="text-xs text-right text-gray-400"><Clock className="h-3 w-3 inline mr-1" />{item.timestamp}</p>
              <p className="text-right truncate max-w-[150px]">{item.translatedText}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}