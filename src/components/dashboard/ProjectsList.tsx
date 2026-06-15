import { projects } from '@/data/dashboard'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/ui/badge'

export const ProjectsList = () => {
  return (
    <GlassCard>
      <h3 className="text-sm font-semibold text-gray-300 mb-4">Active Projects</h3>
      <div className="space-y-3">
        {projects.map((project) => (
          <div key={project.id} className="flex justify-between items-center">
            <div>
              <p className="font-medium text-sm">{project.name}</p>
              <p className="text-xs text-gray-500">{project.language} · Updated {project.updatedAt}</p>
            </div>
            <Badge
              variant={
                project.status === 'completed' ? 'secondary' :
                project.status === 'in-progress' ? 'outline' : 'destructive'
              }
              className="text-xs"
            >
              {project.status}
            </Badge>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}