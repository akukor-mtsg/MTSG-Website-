import { LucideIcon } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  accent?: 'blue' | 'sky'
}

export const ServiceCard = ({ icon: Icon, title, description, accent = 'blue' }: ServiceCardProps) => {
  return (
    <Card className="h-full border-slate-200 bg-white hover:shadow-md transition-shadow">
      <CardHeader className="pb-4">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
            accent === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-sky-50 text-sky-500'
          }`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base leading-relaxed">{description}</CardDescription>
      </CardContent>
    </Card>
  )
}
