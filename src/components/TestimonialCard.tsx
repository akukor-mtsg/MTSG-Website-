import { Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface TestimonialCardProps {
  quote: string
  author: string
  location: string
  rating?: number
}

export const TestimonialCard = ({ quote, author, location, rating = 5 }: TestimonialCardProps) => {
  return (
    <Card className="h-full border-slate-200 bg-white">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex gap-1 mb-4">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <p className="text-slate-700 italic leading-relaxed flex-1">"{quote}"</p>
        <div className="mt-6 pt-4 border-t border-slate-100">
          <p className="font-semibold text-slate-900">{author}</p>
          <p className="text-sm text-slate-500">{location}</p>
        </div>
      </CardContent>
    </Card>
  )
}
