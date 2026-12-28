<?php
/**
 * Richmount Biofuels — Hostinger Shared Business MySQL Configuration Template
 *
 * SETUP INSTRUCTIONS:
 * 1. In Hostinger hPanel -> Databases -> Management, create a MySQL database & user.
 * 2. Copy this file to `api/config.php` on your server (never commit `config.php` to Git).
 * 3. Fill in your Hostinger MySQL credentials below.
 * 4. Import `api/schema.sql` (or the `.sql` export downloaded from Admin Dashboard -> SQL Database & Hostinger)
 *    via Hostinger hPanel -> phpMyAdmin -> Import.
 */

return [
    'db_host' => getenv('DB_HOST') ?: 'localhost',
    'db_port' => getenv('DB_PORT') ?: '3306',
    'db_name' => getenv('DB_NAME') ?: 'REPLACE_WITH_HOSTINGER_DB_NAME',
    'db_user' => getenv('DB_USER') ?: 'REPLACE_WITH_HOSTINGER_DB_USER',
    'db_pass' => getenv('DB_PASS') ?: 'REPLACE_WITH_HOSTINGER_DB_PASSWORD',

    // Optional: leave empty to set up the first Admin login directly from the website UI (stored hashed in MySQL)
    'admin_username' => getenv('ADMIN_USERNAME') ?: '',
    'admin_password' => getenv('ADMIN_PASSWORD') ?: '',
];
