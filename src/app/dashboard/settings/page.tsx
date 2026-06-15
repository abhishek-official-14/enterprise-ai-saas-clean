import { ProfileSettings, NotificationSettings } from '@/components/dashboard/SettingsForms'
import { GlassCard } from '@/components/shared/GlassCard'
import { Switch } from '@/components/ui/switch'

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-400 mt-1">Account preferences and configuration.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProfileSettings />
        <NotificationSettings />
      </div>
      <GlassCard>
        <h3 className="text-lg font-semibold mb-4">Appearance</h3>
        <div className="flex items-center justify-between">
          <span>Dark Mode</span>
          <Switch defaultChecked disabled />
        </div>
      </GlassCard>
    </div>
  )
}