'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Projects', href: '/projects' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Services', href: '/services' },
  { name: 'Visual Gallery', href: '/gallery' },
  { name: 'FAQs', href: '/faqs' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClose = () => setIsOpen(false)

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/95 backdrop-blur-sm py-2 shadow-md' : 'py-4',
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-heading font-bold tracking-tight"
        >
          <span className="text-slate-900">BD</span>
          <span className="text-teal-600">INTERIOR</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-teal-600 px-3 py-2 rounded-md',
                pathname === item.href
                  ? 'text-teal-600 bg-teal-50'
                  : 'text-slate-600 hover:text-teal-600 hover:bg-slate-50'
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Contact Info and Search - Hidden on mobile */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="hidden lg:flex items-center text-sm text-slate-600">
            <Phone className="h-4 w-4 mr-2" />
            <span>+8801711-208563</span>
          </div>
          <Button variant="ghost" size="icon" className="text-slate-600 hover:text-teal-600">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="default" size="sm" asChild className="rounded-full bg-teal-600 hover:bg-teal-700 text-white">
            <Link href="/cost-calculator">
              Cost Calculator
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col h-full">
              {/* Mobile Logo */}
              <div className="py-4 border-b">
                <Link
                  href="/"
                  className="text-2xl font-heading font-bold tracking-tight"
                  onClick={handleClose}
                >
                  <span className="text-slate-900">BD</span>
                  <span className="text-teal-600">INTERIOR</span>
                </Link>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-2 py-6 flex-1">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={handleClose}
                    className={cn(
                      'text-lg font-medium transition-colors py-3 px-4 rounded-md',
                      pathname === item.href
                        ? 'text-teal-600 bg-teal-50'
                        : 'text-slate-600 hover:text-teal-600 hover:bg-slate-50'
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Mobile Contact Info */}
              <div className="py-6 border-t flex flex-col space-y-3">
                <div className="flex items-center text-slate-600">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+8801711-208563</span>
                </div>
                <Button variant="default" asChild className="rounded-full bg-teal-600 hover:bg-teal-700 text-white">
                  <Link href="/cost-calculator" onClick={handleClose}>
                    Cost Calculator
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}