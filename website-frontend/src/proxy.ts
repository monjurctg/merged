import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Define which routes are protected
const protectedRoutes = [
  '/admin/dashboard',
  '/admin/projects',
  '/admin/services',
  '/admin/team',
  '/admin/testimonials',
  '/admin/blog',
  '/admin/media',
  '/admin/messages',
  '/admin/analytics',
  '/admin/settings'
]

// Define which routes are public (don't require authentication)
const publicRoutes = [
  '/',

  '/admin/login',
  '/register',
  '/about',
  '/portfolio',
  '/services',
  '/blog',
  '/contact',
  '/pricing',

]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the route is public first
  const isPublicRoute = publicRoutes.some(route =>
    pathname === route || pathname.startsWith(route + '/')
  ) || publicRoutes.includes(pathname)

  // If it's a public route, allow it
  if (isPublicRoute) {
    return NextResponse.next()
  }

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some(route =>
    pathname === route || pathname.startsWith(route + '/')
  ) || protectedRoutes.includes(pathname)

  // For server-side checking, we'll allow the request to proceed
  // The client-side code will handle the actual authentication check
  // This is because we can't access localStorage from the server-side proxy

  return NextResponse.next()
}

// Configure which routes the proxy should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}