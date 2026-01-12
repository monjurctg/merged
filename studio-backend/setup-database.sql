-- SQL script to create the database and user for the Luxury Interior Design application

-- Create the database
CREATE DATABASE IF NOT EXISTS luxury_interior_design CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create the user (if it doesn't exist)
CREATE USER IF NOT EXISTS 'interior_user'@'localhost' IDENTIFIED BY 'secure_password123';

-- Grant privileges to the user on the database
GRANT ALL PRIVILEGES ON luxury_interior_design.* TO 'interior_user'@'localhost';

-- Apply the changes
FLUSH PRIVILEGES;

-- Optional: Create a backup user with limited privileges
-- CREATE USER IF NOT EXISTS 'interior_backup'@'localhost' IDENTIFIED BY 'backup_password123';
-- GRANT SELECT, LOCK TABLES ON luxury_interior_design.* TO 'interior_backup'@'localhost';
-- FLUSH PRIVILEGES;