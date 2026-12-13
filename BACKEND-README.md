# DOS Multi Services - Backend Deployment Guide

## Requirements
- PHP 8.2 or higher
- MySQL 8.0 or MariaDB 10.4+
- cPanel shared hosting (or any PHP/MySQL host)
- Apache with mod_rewrite (optional)

## Installation Steps

### 1. Upload Files
Upload the entire project folder to your cPanel `public_html` directory (or a subdomain folder).

### 2. Create Database
1. Log in to cPanel → **MySQL Databases**
2. Create a new database (e.g. `username_dos`)
3. Create a database user with a strong password
4. Add the user to the database with **ALL PRIVILEGES**

### 3. Import SQL
1. Go to cPanel → **phpMyAdmin**
2. Select your database
3. Click **Import**
4. Upload `sql/dos_database.sql`
5. Click **Go**

### 4. Configure
1. Copy `config/config.example.php` to `config/config.php`
2. Edit `config/config.php` with your database credentials:
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'your_database_name');
define('DB_USER', 'your_db_user');
define('DB_PASS', 'your_db_password');
define('SITE_URL', 'https://yourdomain.com');
```

### 5. Set Permissions
```
uploads/ folder: 755
uploads/ subfolders: 755
config/config.php: 644
```

### 6. Default Admin Login
- **Email:** admin@dosnpl.com
- **Password:** Admin@123

**IMPORTANT:** Change the admin password immediately after first login.

### 7. Test
1. Visit your domain
2. Go to `/admin/login.php` and log in
3. Test student registration at `/register.php`
4. Test contact form

## Security Checklist
- [ ] Change default admin password
- [ ] Set `display_errors` to 0 in production
- [ ] Use HTTPS
- [ ] Restrict `uploads/` folder with `.htaccess` if needed
- [ ] Regular database backups

## Folder Structure
```
/
├── admin/          # Admin panel PHP files
├── config/         # Configuration
├── includes/       # Core PHP (db, auth, functions)
├── uploads/        # User uploads (protected)
├── sql/            # Database schema
├── css/            # Existing styles
├── js/             # Existing scripts
├── assets/         # Images
├── login.php       # Student login
├── register.php    # Student registration
└── *.html          # Existing frontend pages
```

## Notes
- Existing HTML pages continue to work
- PHP files handle authentication and data
- For full dynamic content, convert key HTML pages to PHP or use AJAX endpoints
- File uploads are validated on the server
- Passwords are hashed with `password_hash()`
- All queries use PDO prepared statements
