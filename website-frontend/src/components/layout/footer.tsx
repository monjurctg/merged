import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="text-2xl font-heading font-bold tracking-tight">
              <span className="text-slate-900">BD</span>
              <span className="text-teal-600">INTERIOR</span>
            </Link>
            <p className="mt-4 text-slate-600 max-w-md">
              BD Interior is the best interior design company in Bangladesh, creating stylish, functional spaces for homes, offices, and businesses.
            </p>

            <div className="mt-6 flex space-x-4">
              <Button variant="outline" size="icon" asChild className="border-slate-200 text-slate-600 hover:bg-teal-600 hover:text-white hover:border-teal-600 flex items-center justify-center">
                <Link href="#" aria-label="Facebook">
                  <Facebook className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild className="border-slate-200 text-slate-600 hover:bg-teal-600 hover:text-white hover:border-teal-600 flex items-center justify-center">
                <Link href="#" aria-label="Instagram">
                  <Instagram className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild className="border-slate-200 text-slate-600 hover:bg-teal-600 hover:text-white hover:border-teal-600 flex items-center justify-center">
                <Link href="#" aria-label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4 text-slate-900">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/home-interior-design" className="text-slate-600 hover:text-teal-600 transition-colors">
                  Home Interior Design
                </Link>
              </li>
              <li>
                <Link href="/services/office-interior-design" className="text-slate-600 hover:text-teal-600 transition-colors">
                  Office Interior Design
                </Link>
              </li>
              <li>
                <Link href="/services/restaurant-interior-design" className="text-slate-600 hover:text-teal-600 transition-colors">
                  Restaurant Interior Design
                </Link>
              </li>
              <li>
                <Link href="/services/exterior-design" className="text-slate-600 hover:text-teal-600 transition-colors">
                  Exterior Interior Design
                </Link>
              </li>
              <li>
                <Link href="/services/custom-furniture-design" className="text-slate-600 hover:text-teal-600 transition-colors">
                  Custom Furniture Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4 text-slate-900">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-teal-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-600">
                  Level 2, House 147, Lane 4, Mohakhali DOHS<br />
                  Dhaka, Bangladesh 1212
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-teal-600" />
                <span className="text-slate-600">+8801711-208563</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-teal-600" />
                <span className="text-slate-600">hello@bdinterior.com</span>
              </li>
            </ul>
          </div>

          {/* Estimate Section */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4 text-slate-900">Get Your Interior Cost Ideas</h3>
            <p className="text-slate-600 mb-4">
              Your dream space starts here. Get design cost straight to your inbox!
            </p>
            <Link
              href="https://bdinterior.com/cost-calculator/"
              className="inline-flex items-center px-4 py-2 bg-teal-600 text-white rounded-md font-medium hover:bg-teal-700 transition-colors"
            >
              Calculate Interior Cost Free!
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center">
          <p className="text-gray-600 text-sm">
            © {currentYear} BD Interior. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}