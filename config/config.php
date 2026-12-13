<?php
/**
 * DOS Multi Services - Production Configuration
 * 
 * INSTRUCTIONS:
 * 1. Rename this file to config.php
 * 2. Update the values below with your cPanel database details
 * 3. Set display_errors to 0 before going live
 */

// === DATABASE (Update these) ===
define('DB_HOST', 'localhost');
define('DB_NAME', 'your_cpanel_database_name');
define('DB_USER', 'your_cpanel_db_user');
define('DB_PASS', 'your_cpanel_db_password');
define('DB_CHARSET', 'utf8mb4');

// === SITE ===
define('SITE_URL', 'https://yourdomain.com');  // No trailing slash
define('SITE_NAME', 'DOS Multi Services Pvt. Ltd.');
define('UPLOAD_PATH', __DIR__ . '/../uploads/');
define('UPLOAD_URL', SITE_URL . '/uploads/');

// === SECURITY ===
define('SESSION_NAME', 'DOS_SESSION');
define('CSRF_TOKEN_NAME', 'csrf_token');

// === UPLOADS ===
define('MAX_FILE_SIZE', 10 * 1024 * 1024); // 10MB
define('ALLOWED_IMAGE_TYPES', ['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
define('ALLOWED_DOC_TYPES', ['application/pdf']);
define('ALLOWED_AUDIO_TYPES', ['audio/mpeg', 'audio/mp3', 'audio/wav']);
define('ALLOWED_VIDEO_TYPES', ['video/mp4']);

// === PRODUCTION SETTINGS ===
// Set to 0 before going live
error_reporting(0);
ini_set('display_errors', 0);

date_default_timezone_set('Asia/Kathmandu');
