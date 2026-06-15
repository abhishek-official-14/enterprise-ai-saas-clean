import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { Upload, Mic, FileText, Settings } from 'lucide-react'
import Link from 'next/link'

const actions = [
  { label: 'New Translation', href: '/dashboard/translation', icon: FileText },
  { label: 'Upload Document', href: '/dashboard/documents', icon: Upload },
  { label: 'Speech to Text', href: '/dashboard/speech', icon: Mic },
  { label: 'API Settings', href: '/dashboard/settings', icon: Settings },
]

export const QuickActions = () => {
  return (
    <GlassCard>
      <h3 className="text-sm font-semibold text-gray-300 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Link key={action.label} href={action.href}>
            <Button variant="outline" className="w-full justify-start h-auto py-3">
              <action.icon className="h-4 w-4 mr-2" />
              <span className="text-xs">{action.label}</span>
            </Button>
          </Link>
        ))}
      </div>
    </GlassCard>
  )
}