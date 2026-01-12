# Deployment Guide

This document provides instructions for deploying the Luxe Design Studio backend application.

## Server Requirements

- PHP >= 8.2
- Composer
- MySQL 5.7+ or PostgreSQL 9.6+
- Redis server
- Node.js (for asset compilation)
- npm or yarn

## Deployment Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd studio-backend
```

### 2. Install PHP Dependencies

```bash
composer install --no-dev --optimize-autoloader
```

### 3. Install Node Dependencies

```bash
npm install --production
```

### 4. Environment Configuration

Copy and configure the environment file:

```bash
cp .env.example .env
```

Update the following variables in `.env`:

- `APP_ENV=production`
- `APP_DEBUG=false`
- `DB_*` - Database connection details
- `REDIS_*` - Redis connection details
- `MAIL_*` - Mail configuration
- `AWS_*` - S3 configuration (if using)

### 5. Generate Application Key

```bash
php artisan key:generate
```

### 6. Run Database Migrations

```bash
php artisan migrate --force
```

### 7. Run Database Seeders (Optional)

```bash
php artisan db:seed --force
```

### 8. Cache Configuration

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### 9. Set File Permissions

```bash
chmod -R 755 storage bootstrap/cache
```

### 10. Configure Web Server

#### Apache

Create a virtual host configuration:

```apache
<VirtualHost *:80>
    ServerName luxedesign-api.com
    DocumentRoot /path/to/studio-backend/public

    <Directory /path/to/studio-backend/public>
        AllowOverride All
        Require all granted
    </Directory>

    ErrorLog ${APACHE_LOG_DIR}/luxedesign-error.log
    CustomLog ${APACHE_LOG_DIR}/luxedesign-access.log combined
</VirtualHost>
```

#### Nginx

Create a server block configuration:

```nginx
server {
    listen 80;
    server_name luxedesign-api.com;
    root /path/to/studio-backend/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-XSS-Protection "1; mode=block";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

### 11. Configure Process Monitors

#### Laravel Horizon

Start Horizon to process queues:

```bash
php artisan horizon
```

For production, use a process monitor like Supervisor:

```ini
[program:luxedesign-horizon]
process_name=%(program_name)s
command=php /path/to/studio-backend/artisan horizon
autostart=true
autorestart=true
user=www-data
redirect_stderr=true
stdout_logfile=/path/to/studio-backend/storage/logs/horizon.log
```

#### Laravel Scheduler

Add to crontab:

```bash
* * * * * cd /path/to/studio-backend && php artisan schedule:run >> /dev/null 2>&1
```

### 12. SSL Configuration

For production, configure SSL certificates using Let's Encrypt:

```bash
sudo certbot --apache -d luxedesign-api.com
```

Or for Nginx:

```bash
sudo certbot --nginx -d luxedesign-api.com
```

## Environment-Specific Configuration

### Production

- Set `APP_ENV=production`
- Set `APP_DEBUG=false`
- Enable caching (config, routes, views)
- Configure proper logging
- Set up monitoring and alerting

### Staging

- Set `APP_ENV=staging`
- May keep `APP_DEBUG=true` for debugging
- Use separate database
- Test new features before production deployment

## Monitoring and Maintenance

### Logs

Monitor the following log files:

- `storage/logs/laravel.log` - Application logs
- `storage/logs/horizon.log` - Queue worker logs
- Web server error logs

### Health Checks

Implement health checks for:

- Database connectivity
- Redis connectivity
- API endpoint responsiveness
- Queue processing

### Backup Strategy

- Database backups
- File storage backups
- Configuration backups
- Regular restore testing

## Troubleshooting

### Common Issues

1. **Permission Errors**
   - Ensure proper file permissions for `storage` and `bootstrap/cache`
   - Check web server user permissions

2. **Database Connection Issues**
   - Verify database credentials in `.env`
   - Check database server status
   - Verify network connectivity

3. **Queue Processing Issues**
   - Check Horizon status
   - Review queue worker logs
   - Verify Redis connectivity

4. **API Performance Issues**
   - Monitor response times
   - Check database query performance
   - Review caching strategy

### Rollback Procedure

1. Revert code deployment
2. Rollback database migrations if needed
3. Clear and rebuild caches
4. Restart services

## Security Considerations

- Keep Laravel and dependencies updated
- Use strong passwords and API keys
- Implement rate limiting
- Regular security audits
- Secure file uploads
- Protect sensitive endpoints