# Luxe Design Studio - Backend

A Laravel backend API for the luxury interior design company website with admin panel.

## Tech Stack

- **Framework**: Laravel 12
- **Authentication**: Laravel Sanctum
- **Authorization**: Spatie Laravel Permission
- **Image Processing**: Intervention Image
- **Admin Panel**: Inertia.js + React
- **Database**: MySQL/PostgreSQL/SQLite
- **File Storage**: Local + S3-ready
- **Queue**: Redis + Laravel Horizon (for AI processing)

## Features

- RESTful API for frontend consumption
- Admin panel with CRUD operations for all content
- Multi-user type system with roles and permissions
- User authentication and authorization
- File upload and management system
- Contact form processing
- AI integration points (placeholders for future implementation)
- Dashboard analytics

## Project Structure

```
app/
├── Http/
│   └── Controllers/
│       └── Api/
│           ├── Admin/       # Admin API controllers
│           └── *.php        # Public API controllers
├── Models/                  # Eloquent models
├── Providers/               # Service providers
config/                      # Configuration files
database/
├── migrations/             # Database migrations
├── seeders/                # Database seeders
resources/
├── js/
│   └── Admin/              # Inertia.js admin panel
routes/                     # API and web routes
tests/                      # PHPUnit tests
```

## API Endpoints

### Public Endpoints
- `GET /api/v1/projects` - List featured projects
- `GET /api/v1/projects/{slug}` - Get project details
- `GET /api/v1/services` - List services
- `GET /api/v1/testimonials` - List featured testimonials
- `GET /api/v1/blog` - List published blog posts
- `GET /api/v1/blog/{slug}` - Get blog post
- `POST /api/v1/contact` - Submit contact form

### Protected Endpoints
- `POST /api/v1/auth/login` - Admin login
- `POST /api/v1/auth/logout` - Admin logout
- `GET /api/v1/user` - Get authenticated user
- CRUD endpoints for all resources:
  - `/api/v1/projects`
  - `/api/v1/services`
  - `/api/v1/team-members`
  - `/api/v1/testimonials`
  - `/api/v1/blog-posts`
  - `/api/v1/contacts`
  - `/api/v1/ai-prompts`

### AI Integration Endpoints (Future)
- `POST /api/v1/ai/chat` - AI chat interface
- `POST /api/v1/ai/generate-case-study` - Generate case study

## Getting Started

1. Install PHP dependencies:
```bash
composer install
```

2. Install Node dependencies:
```bash
npm install
```

3. Copy and configure the environment file:
```bash
cp .env.example .env
php artisan key:generate
```

4. Configure your database in the `.env` file

5. Run database migrations:
```bash
php artisan migrate
```

6. Seed the database (optional):
```bash
php artisan db:seed
```

7. Start the development server:
```bash
php artisan serve
```

8. Compile assets for the admin panel:
```bash
npm run dev
```

## User Types and Roles

The system supports multiple user types with role-based permissions:

### User Types
- **Admin**: Full system access
- **Designer**: Project and content creation access
- **Manager**: Full content management access
- **Client**: Read-only access to projects and content

### Permissions
The system includes granular permissions for all resources:
- User management (view, create, edit, delete)
- Role management (view, create, edit, delete)
- Project management (view, create, edit, delete)
- Service management (view, create, edit, delete)
- Team member management (view, create, edit, delete)
- Testimonial management (view, create, edit, delete)
- Blog post management (view, create, edit, delete)
- Contact form management (view, reply, delete)
- AI prompt management (view, create, edit, delete)
- Dashboard access
- Settings management

## Admin Panel

The admin panel is built with Inertia.js and React, providing a modern SPA experience for content management.

### Access
- URL: `/admin`
- Default admin user: admin@luxedesignstudio.com / password123

### Features
- Dashboard with analytics
- Project management
- Service management
- Team member management
- Testimonial management
- Blog post management
- Contact form submissions
- AI prompt management
- User and role management
- Settings configuration

## AI Integration

The backend includes placeholders for AI integration:
- AI prompt management system
- Queue-based processing for AI requests
- API endpoints for AI services
- Database schema for storing AI interactions

See `AI_INTEGRATION_PLAN.md` in the frontend for detailed implementation plans.

## Deployment

### Laravel Deployment
1. Set proper environment variables
2. Run migrations:
   ```bash
   php artisan migrate --force
   ```
3. Cache configuration:
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```
4. Set up queue workers for background processing

### Server Requirements
- PHP >= 8.2
- Composer
- MySQL/PostgreSQL
- Redis (for queues)
- Node.js (for asset compilation)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is proprietary to Luxe Design Studio.