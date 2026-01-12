import type { Metadata } from 'next'
import './globals.css'
import { playfair, outfit } from '@/lib/fonts/index'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Luxe Design Studio | Premium Interior Solutions',
  description: 'Elevating spaces with timeless elegance and modern functionality. Best interior design company in Bangladesh.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          `${playfair.variable} ${outfit.variable}`,
          'antialiased font-sans'
        )}
      >
        {children}
      </body>
    </html>
  )
}