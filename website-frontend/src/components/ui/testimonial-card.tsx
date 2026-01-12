import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'

interface TestimonialCardProps {
  name: string
  role: string
  company: string
  content: string
  avatarUrl?: string
}

export function TestimonialCard({ name, role, company, content, avatarUrl }: TestimonialCardProps) {
  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardContent className="p-0">
        <div className="text-primary text-4xl sm:text-5xl leading-none mb-3 sm:mb-4">&quot;</div>
        <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base italic">{content}</p>
        <div className="flex items-center">
          {avatarUrl ? (
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 mr-3 sm:mr-4">
              <Image
                src={avatarUrl}
                alt={name}
                fill
                className="rounded-full object-cover"
              />
            </div>
          ) : (
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-muted mr-3 sm:mr-4" />
          )}
          <div>
            <h4 className="font-heading font-semibold text-sm sm:text-base">{name}</h4>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {role}, {company}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}