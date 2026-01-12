# Deployment Guide

This document provides instructions for deploying the Luxe Design Studio frontend application.

## Deployment Options

### Vercel (Recommended)

The frontend is optimized for deployment on Vercel with zero configuration.

1. Connect your GitHub repository to Vercel
2. Select the `website-frontend` directory
3. Configure environment variables if needed
4. Deploy!

### Manual Deployment

For other hosting providers, follow these steps:

## Prerequisites

- Node.js 18+
- npm or yarn
- Git

## Deployment Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd website-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env.production` file with the following variables:

```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api/v1
NEXT_PUBLIC_APP_NAME="Luxe Design Studio"
```

### 4. Build the Application

```bash
npm run build
```

### 5. Start the Production Server

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Server Requirements

For manual deployment, you'll need:

- Node.js 18+
- Reverse proxy (Nginx/Apache) for production
- SSL certificate for HTTPS (recommended)

## Nginx Configuration

Create a server block configuration:

```nginx
server {
    listen 80;
    server_name luxedesign.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name luxedesign.com;

    ssl_certificate /path/to/ssl/certificate.crt;
    ssl_certificate_key /path/to/ssl/private.key;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Environment Variables

### Required Variables

- `NEXT_PUBLIC_API_URL` - The base URL for the backend API
- `NEXT_PUBLIC_APP_NAME` - The application name

### Optional Variables

- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` - For Google Maps integration
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` - Google Analytics ID

## Performance Optimization

### Image Optimization

Next.js automatically optimizes images. For external images:

1. Add domains to `next.config.js`:
```js
module.exports = {
  images: {
    domains: ['your-image-domain.com'],
  },
}
```

### Caching Strategy

- Static assets are automatically cached
- API responses should be cached on the backend
- Consider CDN for global distribution

### Bundle Optimization

- Use dynamic imports for code splitting
- Remove unused dependencies
- Analyze bundle size with `npm run analyze`

## Monitoring and Analytics

### Error Tracking

- Implement error boundaries
- Use services like Sentry for error tracking
- Monitor client-side errors

### Performance Monitoring

- Use Web Vitals reporting
- Monitor Core Web Vitals scores
- Track page load times

### Analytics

- Google Analytics
- Custom event tracking
- Conversion tracking

## SEO Considerations

### Meta Tags

- Dynamic meta tags for each page
- Open Graph tags for social sharing
- Twitter cards

### Sitemap

- `public/sitemap.xml` is automatically served
- Update with actual URLs in production

### Robots.txt

- `public/robots.txt` controls crawler access
- Configure appropriately for staging/production

## Security

### Content Security Policy

Configure in `next.config.js`:

```js
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self';"
          },
        ],
      },
    ]
  },
}
```

### HTTPS

- Always use HTTPS in production
- Redirect HTTP to HTTPS
- Use secure cookies

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check Node.js version compatibility
   - Verify environment variables
   - Clear npm cache: `npm cache clean --force`

2. **Image Loading Issues**
   - Check image domains in next.config.js
   - Verify image URLs
   - Check CORS settings on image server

3. **API Connection Issues**
   - Verify NEXT_PUBLIC_API_URL
   - Check CORS settings on backend
   - Test API endpoints directly

4. **Performance Issues**
   - Analyze bundle size
   - Check for unused dependencies
   - Optimize images

### Rollback Procedure

1. Revert to previous deployment
2. Clear browser cache
3. Monitor for issues
4. Notify team of rollback

## Continuous Deployment

### GitHub Actions

The repository includes GitHub Actions workflows for:

- Automated testing on pull requests
- Deployment on merge to main branch

### Custom CD Pipeline

For custom deployment pipelines:

1. Run tests
2. Build application
3. Deploy to hosting provider
4. Run health checks
5. Notify team of deployment status

## Maintenance

### Regular Updates

- Update Next.js and dependencies regularly
- Monitor for security vulnerabilities
- Test updates in staging environment

### Backup Strategy

- Backup deployment configurations
- Backup environment variables
- Document deployment process

### Monitoring

- Set up uptime monitoring
- Monitor error rates
- Track performance metrics