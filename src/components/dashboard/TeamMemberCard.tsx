import { TeamMember } from '@/types'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/ui/badge'
import { User, Mail, Shield, Edit, Eye } from 'lucide-react'

interface TeamMemberCardProps {
  member: TeamMember
}

export const TeamMemberCard = ({ member }: TeamMemberCardProps) => {
  const roleIcons = {
    admin: Shield,
    editor: Edit,
    viewer: Eye,
  }
  const Icon = roleIcons[member.role]

  return (
    <GlassCard className="flex items-center justify-between p-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
          <User className="h-5 w-5 text-indigo-400" />
        </div>
        <div>
          <p className="font-medium">{member.name}</p>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <Mail className="h-3 w-3" /> {member.email}
          </p>
        </div>
      </div>
      <Badge variant="outline" className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {member.role}
      </Badge>
    </GlassCard>
  )
}