import Card from '../../components/ui/Card'
import { Skill } from '../../data/skills'

interface SkillIconProps {
  skill: Skill
}

export default function SkillIcon({ skill }: SkillIconProps) {
  const Icon = skill.icon

  return (
    <Card className="text-center hover:scale-105 transition-transform p-3 sm:p-4">
      <div className="flex flex-col items-center">
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-primary dark:bg-gray-800">
          <Icon className="text-xl" />
        </div>
        <h3 className="text-sm font-semibold leading-tight">{skill.name}</h3>
      </div>
    </Card>
  )
}