# Developer Setup Guide

## Prerequisites

### Required Software
- **Node.js**: 18+ (use nvm for version management)
- **PHP**: 8.2+
- **Composer**: Latest version
- **MySQL**: 5.7+ or PostgreSQL 9.6+
- **Redis**: Latest version
- **Git**: Latest version

### Recommended Tools
- **Editor**: VS Code
- **VS Code Extensions**:
  - PHP Intelephense
  - Laravel Blade Spacer
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - ES7+ React/Redux snippets

## Initial Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd merged
```

### 2. Backend Setup (studio-backend)

```bash
cd studio-backend

# Install PHP dependencies
composer install

# Install Node dependencies
npm install

# Environment configuration
cp .env.example .env
php artisan key:generate

# Configure database in .env
# Update: DB_DATABASE, DB_USERNAME, DB_PASSWORD

# Run migrations
php artisan migrate

# Seed database (optional)
php artisan db:seed

# Create storage link
php artisan storage:link
```

### 3. Frontend Setup (website-frontend)

```bash
cd ../website-frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Configure API URL in .env.local
# NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

## Running Development Servers

### Backend (Laravel + Admin Panel)

Open terminal and run:

```bash
cd studio-backend

# Terminal 1: Start Laravel server
php artisan serve
# Runs on http://localhost:8000

# Terminal 2: Compile admin assets (Vite)
npm run dev
```

**Admin Panel**: Visit `http://localhost:8000/admin/login`

### Frontend (Next.js)

Open new terminal:

```bash
cd website-frontend

# Start Next.js dev server
npm run dev
# Runs on http://localhost:3000
```

**Public Website**: Visit `http://localhost:3000`

## Database Configuration

### MySQL Setup (macOS with Homebrew)

```bash
# Install MySQL
brew install mysql

# Start MySQL service
brew services start mysql

# Create database
mysql -u root -p
CREATE DATABASE studio_backend;
exit;
```

### Redis Setup

```bash
# Install Redis
brew install redis

# Start Redis service
brew services start redis
```

## Environment Variables

### Backend (.env)

```env
APP_NAME="Interior Design Studio"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=studio_backend
DB_USERNAME=root
DB_PASSWORD=

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

SANCTUM_STATEFUL_DOMAINS=localhost:3000
SESSION_DOMAIN=localhost
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_APP_NAME="Interior Design Studio"
```

## Common Tasks

### Database Operations

```bash
# Fresh migration with seed
php artisan migrate:fresh --seed

# Create new migration
php artisan make:migration create_examples_table

# Create model with migration
php artisan make:model Example -m

# Rollback last migration
php artisan migrate:rollback
```

### Clear Caches

```bash
# Clear all caches
php artisan optimize:clear

# Or individually:
php artisan config:clear
php artisan route:clear
php artisan view:clear
php artisan cache:clear
```

### Create Admin User

```bash
php artisan tinker

# In tinker:
$user = User::create([
    'name' => 'Admin',
    'email' => 'admin@example.com',
    'password' => bcrypt('password')
]);

# Assign superadmin role (after roles are seeded)
$user->assignRole('superadmin');
```

## Building for Production

### Backend

```bash
cd studio-backend

# Install production dependencies
composer install --optimize-autoloader --no-dev

# Build admin assets
npm run build

# Optimize Laravel
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Frontend

```bash
cd website-frontend

# Build for production
npm run build

# Test production build locally
npm run start
```

## Testing

### Backend Tests

```bash
cd studio-backend

# Run all tests
php artisan test

# Run with coverage
php artisan test --coverage

# Run specific test
php artisan test --filter=ProjectTest
```

### Frontend Tests

```bash
cd website-frontend

# Run tests
npm run test

# Run in watch mode
npm run test:watch
```

## Troubleshooting

### Issue: Vite Manifest Error

**Error**: `Unable to locate file in Vite manifest: resources/js/app.jsx`

**Solution**:
```bash
# Delete build cache
rm -rf public/build

# Rebuild assets
npm run build
```

### Issue: Permission Denied

**Error**: `The stream or file "storage/logs/laravel.log" could not be opened`

**Solution**:
```bash
chmod -R 775 storage bootstrap/cache
```

### Issue: Migration Errors

**Error**: Database connection errors

**Solution**:
1. Check MySQL/PostgreSQL is running
2. Verify credentials in `.env`
3. Clear config: `php artisan config:clear`
4. Test connection: `php artisan migrate:status`

### Issue: Port Already in Use

**Error**: `Address already in use`

**Solution**:
```bash
# Find process using port 8000
lsof -ti:8000

# Kill the process
kill -9 <PID>

# Or use different port
php artisan serve --port=8001
```

## Code Quality

### PHP Code Style

```bash
# Format code with Laravel Pint
./vendor/bin/pint

# Check for issues
./vendor/bin/pint --test
```

### JavaScript/TypeScript Linting

```bash
# Backend (admin panel)
cd studio-backend
npm run lint

# Frontend
cd website-frontend
npm run lint
npm run lint:fix
```

## Git Workflow

### Branch Strategy
- `main` - Production code
- `develop` - Development branch
- `feature/*` - New features
- `fix/*` - Bug fixes
- `hotfix/*` - Urgent production fixes

### Commit Guidelines

```bash
# Good commit messages
git commit -m "feat: add project filtering to admin"
git commit -m "fix: resolve image upload error"
git commit -m "docs: update setup instructions"

# Commit prefixes:
# feat: New feature
# fix: Bug fix
# docs: Documentation
# style: Formatting
# refactor: Code restructuring
# test: Adding tests
# chore: Maintenance
```

## Deployment

### Frontend (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy automatically on push

### Backend (Laravel Forge / AWS / DigitalOcean)

1. Configure server with PHP 8.2+, MySQL, Redis
2. Clone repository
3. Run `composer install --optimize-autoloader --no-dev`
4. Configure `.env` for production
5. Run migrations: `php artisan migrate --force`
6. Build assets: `npm run build`
7. Set up queue worker: `php artisan horizon`
8. Configure web server (Nginx/Apache)

## Useful Commands Reference

```bash
# Laravel Artisan
php artisan list                    # All commands
php artisan route:list              # All routes
php artisan make:controller Name    # Create controller
php artisan make:model Name -m      # Model + migration
php artisan tinker                  # REPL

# Composer
composer install                    # Install dependencies
composer update                     # Update dependencies
composer dump-autoload              # Regenerate autoload

# NPM
npm install                         # Install dependencies
npm run dev                         # Development build
npm run build                       # Production build
npm run lint                        # Lint code

# Git
git status                          # Check status
git log --oneline                   # Compact log
git branch -a                       # All branches
git checkout -b feature/name        # New branch
```

## Getting Help

- **Laravel Docs**: https://laravel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Inertia.js Docs**: https://inertiajs.com
- **Shadcn UI**: https://ui.shadcn.com
- **Tailwind CSS**: https://tailwindcss.com/docs
