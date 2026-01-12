import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface ProjectCardProps {
  title: string
  description: string
  category: string
  imageUrl?: string
  href?: string
}

export function ProjectCard({ title, description, category, imageUrl, href }: ProjectCardProps) {
  return (
    <Card className="border-0 shadow-none bg-transparent group overflow-hidden">
      <div className="relative overflow-hidden rounded-lg mb-4 h-48 sm:h-56 md:h-64">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-muted" />
        )}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
      </div>
      <CardContent className="p-0">
        <span className="text-sm text-primary font-medium">{category}</span>
        <h3 className="text-xl font-heading font-semibold mt-1 mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        {href && (
          <Button variant="link" className="p-0 h-auto font-medium" asChild>
            <a href={href}>View project</a>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}