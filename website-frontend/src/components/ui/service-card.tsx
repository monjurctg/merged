import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface ServiceCardProps {
  title: string
  description: string
  icon?: React.ReactNode
  href?: string
}

export function ServiceCard({ title, description, icon, href }: ServiceCardProps) {
  return (
    <Card className="border-0 shadow-none bg-transparent group hover:shadow-lg transition-all duration-300">
      <CardHeader className="p-0 mb-3 sm:mb-4">
        {icon && (
          <div className="h-10 w-10 sm:h-12 sm:w-12 bg-primary rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/90 transition-colors">
            {icon}
          </div>
        )}
        <CardTitle className="text-lg sm:text-xl font-heading font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <CardDescription className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">
          {description}
        </CardDescription>
        {href && (
          <Button variant="link" className="p-0 h-auto font-medium" asChild>
            <a href={href}>Learn more</a>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}