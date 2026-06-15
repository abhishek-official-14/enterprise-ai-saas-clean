import { TeamMemberCard } from '@/components/dashboard/TeamMemberCard'
import { teamMembers } from '@/data/dashboard'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function TeamPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Team</h1>
          <p className="text-gray-400 mt-1">Manage members and permissions.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-500">
          <Plus className="h-4 w-4 mr-2" /> Invite Member
        </Button>
      </div>
      <div className="space-y-4">
        {teamMembers.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  )
}