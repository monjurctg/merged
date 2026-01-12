# Admin Panel Documentation

## Overview
This admin panel provides a comprehensive content management system for the interior design website. It allows administrators to manage all aspects of the website content including projects, services, team members, and testimonials.

## Features
- **Dashboard**: Overview of key metrics and recent activity
- **Projects Management**: Create, read, update, and delete portfolio projects
- **Services Management**: Manage interior design services offered
- **Team Management**: Manage team member profiles and information
- **Testimonials Management**: Handle client testimonials and reviews
- **Authentication**: Secure login system for administrators

## Access
To access the admin panel, navigate to `/admin` in your browser. You'll need administrator credentials to log in.

### Default Login Credentials
- **Email**: admin@example.com
- **Password**: password

*Note: In a production environment, these credentials should be changed and proper authentication should be implemented.*

## Navigation
The admin panel features a sidebar navigation with the following sections:
1. Dashboard
2. Projects
3. Services
4. Team Members
5. Testimonials
6. Blog Posts
7. Media Gallery
8. Messages
9. Analytics
10. Settings

## CRUD Operations
Each content section (Projects, Services, Team Members, Testimonials) supports full CRUD operations:
- **Create**: Add new items through intuitive forms
- **Read**: View lists of items with filtering and search capabilities
- **Update**: Edit existing items with pre-filled forms
- **Delete**: Remove items with confirmation prompts

## Responsive Design
The admin panel is fully responsive and works on desktop, tablet, and mobile devices. The sidebar navigation automatically collapses on smaller screens for optimal viewing.

## Technical Implementation
The admin panel is built with:
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React components from shadcn/ui
- Lucide React icons

All data operations are designed to work with the backend API, though currently simulated in the frontend for demonstration purposes.

## Future Enhancements
Planned improvements include:
- Integration with backend API for real data operations
- User role management
- Media library for image uploads
- Advanced analytics dashboard
- Blog post management
- Contact message management