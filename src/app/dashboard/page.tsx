import { StatCard } from '@/components/dashboard/StatCard'
import { UsageChart } from '@/components/dashboard/UsageChart'
import { TranslationHistory } from '@/components/dashboard/TranslationHistory'
import { ProjectsList } from '@/components/dashboard/ProjectsList'
import { QuickActions } from '@/components/dashboard/QuickActions'
import { Activity, Globe, HardDrive, Zap } from 'lucide-react'
import { usageStats } from '@/data/dashboard'
import { FadeInView } from '@/components/shared/FadeInView'

export default function DashboardHome() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, Alex</h1>
        <p className="text-gray-400 mt-1">Here’s your language infrastructure overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <FadeInView delay={0.1}>
          <StatCard title="Total Requests" value={usageStats.totalRequests.toLocaleString()} icon={<Zap size={18} />} trend="+12.5%" trendUp />
        </FadeInView>
        <FadeInView delay={0.2}>
          <StatCard title="Languages" value={usageStats.languagesUsed.toString()} icon={<Globe size={18} />} />
        </FadeInView>
        <FadeInView delay={0.3}>
          <StatCard title="Storage Used" value={usageStats.storageUsed} icon={<HardDrive size={18} />} trend="+3.2%" />
        </FadeInView>
        <FadeInView delay={0.4}>
          <StatCard title="API Calls" value={usageStats.apiCalls.toLocaleString()} icon={<Activity size={18} />} trend="+8.1%" trendUp />
        </FadeInView>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UsageChart />
        </div>
        <TranslationHistory />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectsList />
        <QuickActions />
      </div>
    </div>
  )
}