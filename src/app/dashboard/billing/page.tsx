import { GlassCard } from '@/components/shared/GlassCard'
import { InvoiceTable } from '@/components/dashboard/InvoiceTable'
import { GradientButton } from '@/components/shared/GradientButton'

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Billing</h1>
        <p className="text-gray-400 mt-1">Manage your plan and invoices.</p>
      </div>

      <GlassCard>
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold">Current Plan: Pro</h3>
            <p className="text-gray-400 text-sm mt-1">$299/month · Next billing: July 1, 2025</p>
            <div className="mt-4 space-y-1 text-sm">
              <div className="flex justify-between max-w-xs">
                <span>Characters used</span>
                <span className="text-indigo-400">784k / 1M</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full">
                <div className="h-2 w-3/4 bg-indigo-500 rounded-full" />
              </div>
            </div>
          </div>
          <GradientButton size="sm">Upgrade</GradientButton>
        </div>
      </GlassCard>

      <InvoiceTable />
    </div>
  )
}