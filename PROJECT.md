# Interior Design Studio - Project Overview

## Project Description

A modern interior design studio website built with **Laravel 12 + Inertia.js React** for the admin panel and **Next.js 16** for the public frontend. The project features role-based access control (Superadmin, Admin, Manager) with Shadcn UI and Tailwind CSS.

## Repository Structure

```
merged/
├── website-frontend/           # Next.js public website
│   ├── src/
│   │   ├── app/                # Next.js pages (App Router)
│   │   ├── components/         # UI components
│   │   └── lib/                # Utilities
│   └── package.json
│
└── studio-backend/             # Laravel admin backend
    ├── app/
    │   ├── Http/Controllers/Admin/  # Inertia controllers
    │   └── Models/             # Eloquent models
    ├── resources/
    │   └── js/Admin/           # React admin panel
    │       ├── pages/          # Inertia pages
    │       ├── layouts/        # Admin layouts
    │       └── components/     # UI components
    ├── routes/
    │   ├── web.php             # Admin routes (Inertia)
    │   └── api.php             # Public API routes
    └── database/
        └── migrations/
```

## Technology Stack

### Admin Panel (studio-backend)
- **Backend**: Laravel 12
- **Frontend**: Inertia.js + React 19
- **UI**: Shadcn UI + Tailwind CSS v4
- **State**: Zustand
- **Auth**: Laravel Sanctum + Spatie Permission
- **Build**: Vite

### Public Website (website-frontend)
- **Framework**: Next.js 16 (App Router + RSC)
- **Language**: TypeScript (strict mode)
- **UI**: Shadcn UI + Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Deployment**: Vercel-ready

## Core Features

### Admin Panel
- **Dashboard**: Analytics overview with stats
- **Projects Management**: CRUD with image uploads
- **Services Management**: CRUD operations
- **Team Management**: Team member profiles
- **Testimonials**: Client testimonials
- **Blog**: Blog post management
- **Contact Leads**: Form submission inbox
- **Role-Based Access**: Superadmin, Admin, Manager roles

### Public Website
- **Home**: Hero, services, portfolio, testimonials
- **About**: Company story, mission, team
- **Services**: Interior design services
- **Portfolio**: Project showcase with filtering
- **Project Details**: Individual project pages
- **Contact**: Contact form with validation
- **Blog**: Dynamic blog posts

## Database Models

- **User** - Admin users with roles (Spatie Permission)
- **Project** - Portfolio projects
- **Service** - Service offerings
- **TeamMember** - Team profiles
- **Testimonial** - Client testimonials
- **BlogPost** - Blog content
- **Contact** - Contact form submissions
- **Portfolio** - Portfolio items (legacy, may be duplicate of Project)

## API Endpoints

### Public API (for Next.js frontend)
- `GET /api/v1/projects` - List projects
- `GET /api/v1/projects/{slug}` - Project details
- `GET /api/v1/services` - List services
- `GET /api/v1/testimonials` - List testimonials
- `GET /api/v1/blog` - List blog posts
- `GET /api/v1/blog/{slug}` - Blog post details
- `POST /api/v1/contact` - Submit contact form

### Admin Routes (Inertia.js)
- `GET /admin/login` - Login page
- `GET /admin/dashboard` - Dashboard
- Resource routes for: projects, services, team, testimonials, blog, contacts

## Role-Based Permissions

### Superadmin
- Full system access
- User management
- All CRUD operations
- Settings management

### Admin
- Content management (CRUD)
- View analytics
- Manage leads
- Limited settings access

### Manager
- View-only access
- Lead management
- Basic reporting

## Design System

### Colors
- **Primary**: Black (#000000)
- **Secondary**: White (#FFFFFF)
- **Accent**: Gold (#D4AF37)
- **Neutral**: Soft Grey (#F5F5F5)

### Typography
- **Headings**: Playfair Display
- **Body**: Inter

### Components (Shadcn UI)
- Button, Card, Badge, Dialog
- Input, Label, Select, Textarea
- Table, DropdownMenu, Tabs
- Form components with validation

## Current Issues (To Be Fixed)

1. **Duplicate Files**:
   - `app.js`, `app.jsx`, `app 2.jsx` in resources/js
   - `package-lock 2.json` in website-frontend

2. **Redundant Controllers**:
   - Both `Admin/*` and `Api/Admin/*` controllers exist
   - Need to consolidate to Inertia pattern only

3. **Missing Integrations**:
   - Shadcn UI not fully integrated
   - Zustand not implemented
   - Role permissions not properly configured

4. **Running Services**:
   - Two PHP servers running simultaneously
   - Need to stop duplicate process

## Deployment

### Frontend (Next.js)
- **Platform**: Vercel
- **Build**: `npm run build`
- **Environment**: Configure `NEXT_PUBLIC_API_URL`

### Backend (Laravel)
- **Platform**: Any PHP hosting (Laravel Forge, AWS, etc.)
- **Web Server**: Nginx/Apache
- **Database**: MySQL/PostgreSQL
- **Queue**: Redis + Laravel Horizon
- **Build**: `npm run build` for admin assets

## Future Enhancements

- AI chatbot for design consultations
- Client portal for project collaboration
- E-commerce for design products
- Mobile app
- AR/VR design visualization
