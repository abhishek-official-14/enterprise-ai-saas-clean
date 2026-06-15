'use client'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'

export const ProfileSettings = () => (
  <GlassCard>
    <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
    <div className="space-y-4">
      <div>
        <label className="text-sm text-gray-400">Name</label>
        <Input defaultValue="Alex Morgan" className="mt-1" />
      </div>
      <div>
        <label className="text-sm text-gray-400">Email</label>
        <Input defaultValue="alex@company.com" className="mt-1" />
      </div>
      <Button>Save Changes</Button>
    </div>
  </GlassCard>
)

export const NotificationSettings = () => (
  <GlassCard>
    <h3 className="text-lg font-semibold mb-4">Notifications</h3>
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span>Email alerts</span>
        <Switch defaultChecked />
      </div>
      <div className="flex items-center justify-between">
        <span>Usage reports</span>
        <Switch />
      </div>
    </div>
  </GlassCard>
)