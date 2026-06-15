import { invoices } from '@/data/dashboard'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/ui/badge'

export const InvoiceTable = () => {
  return (
    <GlassCard>
      <h3 className="text-lg font-semibold mb-4">Invoice History</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-white/5">
              <th className="pb-3 font-medium">Invoice</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-white/5 last:border-0">
                <td className="py-3">{inv.id}</td>
                <td>{inv.date}</td>
                <td>{inv.amount}</td>
                <td>
                  <Badge
                    variant={inv.status === 'paid' ? 'secondary' : inv.status === 'pending' ? 'outline' : 'destructive'}
                  >
                    {inv.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  )
}