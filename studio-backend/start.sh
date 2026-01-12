#!/bin/bash

# Simple Laravel server startup script optimized for low-resource environments

# Clear caches to reduce memory usage
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Start the server with minimal workers
php artisan serve --port=8000 --host=127.0.0.1

echo "Laravel development server started on http://127.0.0.1:8000"