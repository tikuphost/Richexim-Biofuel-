<?php
/**
 * Richmount Biofuels — Hostinger Shared Business Plan PHP 8 PDO MySQL REST API
 *
 * Compatible with Apache + PHP 8.x + MySQL/MariaDB (zero external Composer packages required).
 * Uses 100% PDO prepared statements, bcrypt password hashing, and Bearer token sessions.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$configFile = __DIR__ . '/config.php';
if (!file_exists($configFile)) {
    http_response_code(503);
    echo json_encode([
        'error' => 'Database configuration missing. Copy api/config.example.php to api/config.php with your Hostinger MySQL credentials.'
    ]);
    exit;
}

$config = require $configFile;

try {
    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
        $config['db_host'] ?? 'localhost',
        $config['db_port'] ?? '3306',
        $config['db_name'] ?? ''
    );
    $pdo = new PDO($dsn, $config['db_user'] ?? '', $config['db_pass'] ?? '', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'MySQL connection failed. Verify api/config.php credentials.']);
    exit;
}

// ==================== HELPERS ====================

function json_response($data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function get_json_body(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function extract_bearer_token(): ?string {
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if (!$auth && function_exists('getallheaders')) {
        $headers = getallheaders();
        $auth = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    }
    if (str_starts_with($auth, 'Bearer ')) {
        $token = trim(substr($auth, 7));
        return $token !== '' ? $token : null;
    }
    return null;
}

function validate_safe_url(string $url, bool $allowRelative = false): bool {
    $trimmed = trim($url);
    if ($trimmed === '') return false;
    if ($allowRelative && (str_starts_with($trimmed, './') || str_starts_with($trimmed, '/'))) {
        return true;
    }
    $scheme = strtolower((string) parse_url($trimmed, PHP_URL_SCHEME));
    return in_array($scheme, ['http', 'https', 'mailto', 'tel'], true);
}

function get_env_admin(array $config): ?array {
    $pass = trim((string) ($config['admin_password'] ?? ''));
    if ($pass === '') return null;
    $user = trim((string) ($config['admin_username'] ?? 'admin@richmountbiofuels.com'));
    return ['username' => $user, 'password' => $pass];
}

function get_authenticated_admin(PDO $pdo): ?array {
    $token = extract_bearer_token();
    if (!$token) return null;
    $tokenHash = hash('sha256', $token);
    $stmt = $pdo->prepare('SELECT userId, username, displayName, expiresAt FROM admin_sessions WHERE tokenHash = ? LIMIT 1');
    $stmt->execute([$tokenHash]);
    $row = $stmt->fetch();
    if (!$row) return null;
    if (strtotime((string) $row['expiresAt']) < time()) {
        $del = $pdo->prepare('DELETE FROM admin_sessions WHERE tokenHash = ?');
        $del->execute([$tokenHash]);
        return null;
    }
    return [
        'id' => (string) $row['userId'],
        'username' => (string) $row['username'],
        'displayName' => (string) $row['displayName'],
        'role' => 'Admin',
    ];
}

function require_admin(PDO $pdo): array {
    $admin = get_authenticated_admin($pdo);
    if (!$admin) {
        json_response(['error' => 'Administrator authentication required. Please sign in.'], 401);
    }
    return $admin;
}

function create_admin_session(PDO $pdo, array $user): string {
    $token = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $token);
    $now = gmdate('c');
    $expiresAt = gmdate('c', time() + 12 * 3600);
    $pdo->prepare('DELETE FROM admin_sessions WHERE expiresAt < ?')->execute([$now]);
    $pdo->prepare(
        'INSERT INTO admin_sessions (tokenHash, userId, username, displayName, createdAt, expiresAt) VALUES (?, ?, ?, ?, ?, ?)'
    )->execute([$tokenHash, $user['id'], $user['username'], $user['displayName'], $now, $expiresAt]);
    return $token;
}

function safe_json_decode(?string $raw, $default = []) {
    if (!$raw) return $default;
    $decoded = json_decode($raw, true);
    return $decoded === null ? $default : $decoded;
}

function get_db_stats(PDO $pdo): array {
    $tables = [
        'products', 'categories', 'quotes', 'certifications', 'articles',
        'careers', 'job_applications', 'inquiries', 'chat_messages',
        'chat_sessions', 'faqs', 'site_content', 'social_links',
        'media_assets', 'seo_metadata', 'admin_users'
    ];
    $counts = [];
    foreach ($tables as $t) {
        try {
            $counts[$t] = (int) $pdo->query("SELECT COUNT(*) FROM `{$t}`")->fetchColumn();
        } catch (Throwable $e) {
            $counts[$t] = 0;
        }
    }
    return [
        'sizeBytes' => 0,
        'formattedSize' => 'MySQL Managed',
        'tableCounts' => $counts,
        'lastBackupAt' => null,
        'serverUptimeSec' => 0,
        'engine' => 'MySQL / MariaDB (Hostinger Shared Business)',
        'storageType' => 'Hostinger NVMe MySQL',
    ];
}

// ==================== ROUTING ====================

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$apiPos = strpos($uriPath, '/api');
$route = $apiPos !== false ? substr($uriPath, $apiPos + 4) : $uriPath;
$route = '/' . ltrim($route, '/');
if ($route !== '/' && str_ends_with($route, '/')) {
    $route = rtrim($route, '/');
}

// Health
if ($route === '/health' && $method === 'GET') {
    json_response([
        'status' => 'ok',
        'service' => 'Richmount Biofuels Hostinger PHP/MySQL API',
        'timestamp' => gmdate('c'),
    ]);
}

// Auth Status
if ($route === '/auth/status' && $method === 'GET') {
    $envAdmin = get_env_admin($config);
    $adminCount = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    $user = get_authenticated_admin($pdo);
    json_response([
        'setupRequired' => (!$envAdmin && $adminCount === 0),
        'envConfigured' => (bool) $envAdmin,
        'authenticated' => (bool) $user,
        'user' => $user,
    ]);
}

// First-run Admin Setup
if ($route === '/auth/setup' && $method === 'POST') {
    if (get_env_admin($config)) {
        json_response(['error' => 'Admin credentials are managed via config.php.'], 403);
    }
    $adminCount = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    if ($adminCount > 0) {
        json_response(['error' => 'Administrator account is already configured. Please sign in.'], 403);
    }
    $body = get_json_body();
    $username = strtolower(trim((string) ($body['username'] ?? '')));
    $displayName = trim((string) ($body['displayName'] ?? 'Administrator')) ?: 'Administrator';
    $password = (string) ($body['password'] ?? '');
    if (strlen($username) < 3 || strlen($username) > 160) {
        json_response(['error' => 'Please enter a valid admin email or username.'], 400);
    }
    if (strlen($password) < 8) {
        json_response(['error' => 'Password must be at least 8 characters long.'], 400);
    }
    $userId = 'admin-' . bin2hex(random_bytes(8));
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $now = gmdate('c');
    $pdo->prepare(
        'INSERT INTO admin_users (id, username, displayName, passwordHash, role, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)'
    )->execute([$userId, $username, $displayName, $hash, 'Admin', $now, $now]);
    $user = ['id' => $userId, 'username' => $username, 'displayName' => $displayName, 'role' => 'Admin'];
    $token = create_admin_session($pdo, $user);
    json_response(['success' => true, 'token' => $token, 'user' => $user], 201);
}

// Admin Login
if ($route === '/auth/login' && $method === 'POST') {
    $body = get_json_body();
    $username = strtolower(trim((string) ($body['username'] ?? '')));
    $password = (string) ($body['password'] ?? '');
    if ($username === '' || $password === '') {
        json_response(['error' => 'Username and password are required.'], 400);
    }
    $envAdmin = get_env_admin($config);
    if ($envAdmin) {
        if (!hash_equals(strtolower($envAdmin['username']), $username) || !hash_equals($envAdmin['password'], $password)) {
            json_response(['error' => 'Invalid administrator username or password.'], 401);
        }
        $user = ['id' => 'admin-env', 'username' => $envAdmin['username'], 'displayName' => 'Executive Administrator', 'role' => 'Admin'];
        $token = create_admin_session($pdo, $user);
        json_response(['success' => true, 'token' => $token, 'user' => $user]);
    }
    $stmt = $pdo->prepare('SELECT id, username, displayName, passwordHash, role FROM admin_users WHERE LOWER(username) = ? LIMIT 1');
    $stmt->execute([$username]);
    $row = $stmt->fetch();
    if (!$row || !password_verify($password, (string) $row['passwordHash'])) {
        json_response(['error' => 'Invalid administrator username or password.'], 401);
    }
    $user = [
        'id' => (string) $row['id'],
        'username' => (string) $row['username'],
        'displayName' => (string) ($row['displayName'] ?: 'Administrator'),
        'role' => (string) ($row['role'] ?: 'Admin'),
    ];
    $token = create_admin_session($pdo, $user);
    json_response(['success' => true, 'token' => $token, 'user' => $user]);
}

// Admin Logout
if ($route === '/auth/logout' && $method === 'POST') {
    $token = extract_bearer_token();
    if ($token) {
        $pdo->prepare('DELETE FROM admin_sessions WHERE tokenHash = ?')->execute([hash('sha256', $token)]);
    }
    json_response(['success' => true]);
}

// Change Password
if ($route === '/auth/change-password' && $method === 'POST') {
    $admin = require_admin($pdo);
    if (get_env_admin($config)) {
        json_response(['error' => 'Password is controlled by config.php.'], 400);
    }
    $body = get_json_body();
    $current = (string) ($body['currentPassword'] ?? '');
    $newPass = (string) ($body['newPassword'] ?? '');
    if (strlen($newPass) < 8) {
        json_response(['error' => 'New password must be at least 8 characters long.'], 400);
    }
    $stmt = $pdo->prepare('SELECT passwordHash FROM admin_users WHERE id = ? LIMIT 1');
    $stmt->execute([$admin['id']]);
    $row = $stmt->fetch();
    if (!$row || !password_verify($current, (string) $row['passwordHash'])) {
        json_response(['error' => 'Current password is incorrect.'], 401);
    }
    $pdo->prepare('UPDATE admin_users SET passwordHash = ?, updatedAt = ? WHERE id = ?')
        ->execute([password_hash($newPass, PASSWORD_DEFAULT), gmdate('c'), $admin['id']]);
    json_response(['success' => true, 'message' => 'Administrator password updated successfully.']);
}

// Full App Hydration
if ($route === '/data/all' && $method === 'GET') {
    $categories = $pdo->query('SELECT * FROM categories ORDER BY name ASC')->fetchAll();
    $products = array_map(function ($p) {
        $p['packagingOptions'] = safe_json_decode($p['packagingOptions'] ?? '[]', []);
        $p['applications'] = safe_json_decode($p['applications'] ?? '[]', []);
        $p['inStock'] = (bool) $p['inStock'];
        $p['featured'] = (bool) $p['featured'];
        $p['calorificMin'] = (float) $p['calorificMin'];
        $p['calorificMax'] = (float) $p['calorificMax'];
        $p['minOrderQty'] = (float) $p['minOrderQty'];
        $p['basePriceUSD'] = (float) $p['basePriceUSD'];
        return $p;
    }, $pdo->query('SELECT * FROM products ORDER BY name ASC')->fetchAll());

    $quotes = array_map(function ($q) {
        $q['items'] = safe_json_decode($q['items'] ?? '[]', []);
        return $q;
    }, $pdo->query('SELECT * FROM quotes ORDER BY createdAt DESC')->fetchAll());

    $certifications = $pdo->query('SELECT * FROM certifications ORDER BY name ASC')->fetchAll();

    $articles = array_map(function ($a) {
        $a['tags'] = safe_json_decode($a['tags'] ?? '[]', []);
        return $a;
    }, $pdo->query('SELECT * FROM articles ORDER BY date DESC')->fetchAll());

    $careers = array_map(function ($c) {
        $c['requirements'] = safe_json_decode($c['requirements'] ?? '[]', []);
        $c['responsibilities'] = safe_json_decode($c['responsibilities'] ?? '[]', []);
        $c['active'] = (bool) $c['active'];
        return $c;
    }, $pdo->query('SELECT * FROM careers ORDER BY title ASC')->fetchAll());

    $jobApplications = $pdo->query('SELECT * FROM job_applications ORDER BY submittedAt DESC')->fetchAll();
    $inquiries = $pdo->query('SELECT * FROM inquiries ORDER BY createdAt DESC')->fetchAll();

    $chatHistory = array_map(function ($m) {
        $m['suggestedPrompts'] = safe_json_decode($m['suggestedPrompts'] ?? '[]', []);
        $m['attachments'] = safe_json_decode($m['attachments'] ?? '[]', []);
        return $m;
    }, $pdo->query('SELECT * FROM chat_messages ORDER BY timestamp ASC')->fetchAll());

    $chatSessions = array_map(function ($s) {
        $s['tags'] = safe_json_decode($s['tags'] ?? '[]', []);
        return $s;
    }, $pdo->query('SELECT * FROM chat_sessions ORDER BY lastMessageTime DESC')->fetchAll());

    $seoMetadata = [];
    foreach ($pdo->query('SELECT * FROM seo_metadata')->fetchAll() as $row) {
        $seoMetadata[$row['pageKey']] = $row;
    }

    $faqs = array_map(function ($f) {
        $f['tags'] = safe_json_decode($f['tags'] ?? '[]', []);
        return $f;
    }, $pdo->query('SELECT * FROM faqs ORDER BY id ASC')->fetchAll());

    $socialLinks = array_map(function ($s) {
        $s['enabled'] = (bool) $s['enabled'];
        $s['sortOrder'] = (int) $s['sortOrder'];
        return $s;
    }, $pdo->query('SELECT * FROM social_links ORDER BY sortOrder ASC, label ASC')->fetchAll());

    $mediaAssets = $pdo->query('SELECT id, name, category, url, mimeType, sizeBytes, createdAt FROM media_assets ORDER BY createdAt DESC')->fetchAll();

    $siteContent = [];
    foreach ($pdo->query('SELECT `key`, value FROM site_content')->fetchAll() as $row) {
        $decoded = json_decode($row['value'], true);
        $siteContent[$row['key']] = ($decoded !== null) ? $decoded : $row['value'];
    }

    $metrics = $siteContent['metrics'] ?? [
        'annualTonnage' => '65,500+ MT',
        'countriesExported' => '30+',
        'clientsServed' => '300+',
        'yearsExperience' => '30+ Yrs',
    ];

    json_response([
        'products' => $products,
        'categories' => $categories,
        'quotes' => $quotes,
        'certifications' => $certifications,
        'articles' => $articles,
        'careers' => $careers,
        'faqs' => $faqs,
        'siteContent' => $siteContent,
        'socialLinks' => $socialLinks,
        'mediaAssets' => $mediaAssets,
        'jobApplications' => $jobApplications,
        'inquiries' => $inquiries,
        'chatHistory' => $chatHistory,
        'chatSessions' => $chatSessions,
        'databaseStats' => get_db_stats($pdo),
        'seoMetadata' => $seoMetadata,
        'metrics' => $metrics,
    ]);
}

// Site Content
if ($route === '/site-content' && $method === 'GET') {
    $content = [];
    foreach ($pdo->query('SELECT `key`, value FROM site_content')->fetchAll() as $row) {
        $decoded = json_decode($row['value'], true);
        $content[$row['key']] = ($decoded !== null) ? $decoded : $row['value'];
    }
    json_response($content);
}

if (preg_match('#^/site-content/([^/]+)$#', $route, $m) && $method === 'PUT') {
    require_admin($pdo);
    $key = urldecode($m[1]);
    $rawBody = file_get_contents('php://input');
    $pdo->prepare('REPLACE INTO site_content (`key`, value) VALUES (?, ?)')->execute([$key, $rawBody ?: '{}']);
    json_response(['success' => true]);
}

// Social Links
if ($route === '/social-links' && $method === 'GET') {
    $rows = array_map(function ($s) {
        $s['enabled'] = (bool) $s['enabled'];
        $s['sortOrder'] = (int) $s['sortOrder'];
        return $s;
    }, $pdo->query('SELECT * FROM social_links ORDER BY sortOrder ASC, label ASC')->fetchAll());
    json_response($rows);
}

if ($route === '/social-links' && $method === 'POST') {
    require_admin($pdo);
    $b = get_json_body();
    $url = trim((string) ($b['url'] ?? ''));
    if (!validate_safe_url($url)) {
        json_response(['error' => 'Valid http(s), mailto, or tel URL is required.'], 400);
    }
    $id = $b['id'] ?? ('soc-' . (int) (microtime(true) * 1000));
    $pdo->prepare('REPLACE INTO social_links (id, platform, label, url, handle, enabled, sortOrder) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([$id, trim((string) ($b['platform'] ?? 'website')), trim((string) ($b['label'] ?? 'Link')), $url, trim((string) ($b['handle'] ?? '')), !empty($b['enabled']) || !isset($b['enabled']) ? 1 : 0, (int) ($b['sortOrder'] ?? 0)]);
    json_response(['id' => $id, 'success' => true], 201);
}

if (preg_match('#^/social-links/([^/]+)$#', $route, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'PUT') {
        require_admin($pdo);
        $b = get_json_body();
        $url = trim((string) ($b['url'] ?? ''));
        if ($url !== '' && !validate_safe_url($url)) {
            json_response(['error' => 'Invalid URL.'], 400);
        }
        $pdo->prepare('UPDATE social_links SET platform = ?, label = ?, url = ?, handle = ?, enabled = ?, sortOrder = ? WHERE id = ?')
            ->execute([trim((string) ($b['platform'] ?? 'website')), trim((string) ($b['label'] ?? '')), $url, trim((string) ($b['handle'] ?? '')), !empty($b['enabled']) ? 1 : 0, (int) ($b['sortOrder'] ?? 0), $id]);
        json_response(['success' => true]);
    }
    if ($method === 'DELETE') {
        require_admin($pdo);
        $pdo->prepare('DELETE FROM social_links WHERE id = ?')->execute([$id]);
        json_response(['success' => true]);
    }
}

// Media Assets (SQL-stored image uploads)
if ($route === '/media' && $method === 'GET') {
    json_response($pdo->query('SELECT id, name, category, url, mimeType, sizeBytes, createdAt FROM media_assets ORDER BY createdAt DESC')->fetchAll());
}

if (preg_match('#^/media/([^/]+)/file$#', $route, $m) && $method === 'GET') {
    $stmt = $pdo->prepare('SELECT mimeType, dataUrl FROM media_assets WHERE id = ? LIMIT 1');
    $stmt->execute([urldecode($m[1])]);
    $row = $stmt->fetch();
    if ($row && preg_match('#^data:(image/(?:jpeg|jpg|png|webp|gif));base64,(.+)$#i', (string) $row['dataUrl'], $dm)) {
        header('Content-Type: ' . $dm[1]);
        header('Cache-Control: public, max-age=31536000');
        echo base64_decode($dm[2]);
        exit;
    }
    http_response_code(404);
    exit('Image not found');
}

if ($route === '/media' && $method === 'POST') {
    require_admin($pdo);
    $b = get_json_body();
    $id = 'media-' . (int) (microtime(true) * 1000);
    $now = gmdate('c');
    $name = trim((string) ($b['name'] ?? 'Uploaded Image'));
    $category = trim((string) ($b['category'] ?? 'General'));
    $dataUrl = (string) ($b['dataUrl'] ?? '');
    if ($dataUrl !== '' && preg_match('#^data:(image/(?:jpeg|jpg|png|webp|gif));base64,([A-Za-z0-9+/=\s]+)$#i', $dataUrl, $dm)) {
        $size = (int) (strlen($dm[2]) * 3 / 4);
        if ($size > 5 * 1024 * 1024) {
            json_response(['error' => 'Image size must be under 5 MB.'], 400);
        }
        $assetUrl = "./api/media/{$id}/file";
        $pdo->prepare('INSERT INTO media_assets (id, name, category, url, mimeType, dataUrl, sizeBytes, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
            ->execute([$id, $name, $category, $assetUrl, strtolower($dm[1]), $dataUrl, $size, $now]);
        json_response(['id' => $id, 'name' => $name, 'category' => $category, 'url' => $assetUrl, 'mimeType' => strtolower($dm[1]), 'sizeBytes' => $size, 'createdAt' => $now], 201);
    }
    $url = trim((string) ($b['url'] ?? ''));
    if (validate_safe_url($url, true)) {
        $pdo->prepare('INSERT INTO media_assets (id, name, category, url, mimeType, dataUrl, sizeBytes, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
            ->execute([$id, $name, $category, $url, 'image/jpeg', '', 0, $now]);
        json_response(['id' => $id, 'name' => $name, 'category' => $category, 'url' => $url, 'mimeType' => 'image/jpeg', 'sizeBytes' => 0, 'createdAt' => $now], 201);
    }
    json_response(['error' => 'Provide a valid image upload or URL.'], 400);
}

if (preg_match('#^/media/([^/]+)$#', $route, $m) && $method === 'DELETE') {
    require_admin($pdo);
    $pdo->prepare('DELETE FROM media_assets WHERE id = ?')->execute([urldecode($m[1])]);
    json_response(['success' => true]);
}

// Products CRUD
if ($route === '/products' && $method === 'POST') {
    require_admin($pdo);
    $p = get_json_body();
    $id = $p['id'] ?? ('prod-' . (int) (microtime(true) * 1000));
    $pdo->prepare('REPLACE INTO products (id, name, category, subCategory, code, hsCode, calorificValue, calorificMin, calorificMax, moisture, ashContent, bulkDensity, fixedCarbon, volatileMatter, particleSize, minOrderQty, basePriceUSD, packagingOptions, harvestSeason, origin, applications, description, inStock, featured, gradeTier, imageUrl) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([
            $id, $p['name'] ?? '', $p['category'] ?? '', $p['subCategory'] ?? '', $p['code'] ?? '', $p['hsCode'] ?? '',
            $p['calorificValue'] ?? '', (float) ($p['calorificMin'] ?? 0), (float) ($p['calorificMax'] ?? 0),
            $p['moisture'] ?? '', $p['ashContent'] ?? '', $p['bulkDensity'] ?? '', $p['fixedCarbon'] ?? '',
            $p['volatileMatter'] ?? '', $p['particleSize'] ?? '', (float) ($p['minOrderQty'] ?? 20), (float) ($p['basePriceUSD'] ?? 0),
            json_encode($p['packagingOptions'] ?? []), $p['harvestSeason'] ?? '', $p['origin'] ?? 'India',
            json_encode($p['applications'] ?? []), $p['description'] ?? '', !empty($p['inStock']) ? 1 : 0,
            !empty($p['featured']) ? 1 : 0, $p['gradeTier'] ?? 'Industrial Premium', $p['imageUrl'] ?? ''
        ]);
    json_response(['success' => true, 'id' => $id], 201);
}

if (preg_match('#^/products/([^/]+)$#', $route, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'PUT') {
        require_admin($pdo);
        $p = get_json_body();
        $pdo->prepare('UPDATE products SET name=?, category=?, subCategory=?, code=?, hsCode=?, calorificValue=?, calorificMin=?, calorificMax=?, moisture=?, ashContent=?, bulkDensity=?, fixedCarbon=?, volatileMatter=?, particleSize=?, minOrderQty=?, basePriceUSD=?, packagingOptions=?, harvestSeason=?, origin=?, applications=?, description=?, inStock=?, featured=?, gradeTier=?, imageUrl=? WHERE id=?')
            ->execute([
                $p['name'] ?? '', $p['category'] ?? '', $p['subCategory'] ?? '', $p['code'] ?? '', $p['hsCode'] ?? '',
                $p['calorificValue'] ?? '', (float) ($p['calorificMin'] ?? 0), (float) ($p['calorificMax'] ?? 0),
                $p['moisture'] ?? '', $p['ashContent'] ?? '', $p['bulkDensity'] ?? '', $p['fixedCarbon'] ?? '',
                $p['volatileMatter'] ?? '', $p['particleSize'] ?? '', (float) ($p['minOrderQty'] ?? 20), (float) ($p['basePriceUSD'] ?? 0),
                json_encode($p['packagingOptions'] ?? []), $p['harvestSeason'] ?? '', $p['origin'] ?? 'India',
                json_encode($p['applications'] ?? []), $p['description'] ?? '', !empty($p['inStock']) ? 1 : 0,
                !empty($p['featured']) ? 1 : 0, $p['gradeTier'] ?? 'Industrial Premium', $p['imageUrl'] ?? '', $id
            ]);
        json_response(['success' => true]);
    }
    if ($method === 'DELETE') {
        require_admin($pdo);
        $pdo->prepare('DELETE FROM products WHERE id = ?')->execute([$id]);
        json_response(['success' => true]);
    }
}

// Quotes
if ($route === '/quotes' && $method === 'POST') {
    $q = get_json_body();
    $id = $q['id'] ?? ('rfq-' . (int) (microtime(true) * 1000));
    $pdo->prepare('REPLACE INTO quotes (id, quoteNumber, createdAt, buyerName, buyerCompany, buyerEmail, buyerPhone, buyerCountry, destinationPort, incoterm, items, subtotalUSD, freightCostUSD, insuranceCostUSD, inspectionFeeUSD, discountUSD, totalUSD, status, notes, paymentTerms, estimatedDeliveryWeeks, validUntil, assignedManager) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([
            $id, $q['quoteNumber'] ?? '', $q['createdAt'] ?? gmdate('c'), $q['buyerName'] ?? '', $q['buyerCompany'] ?? '',
            $q['buyerEmail'] ?? '', $q['buyerPhone'] ?? '', $q['buyerCountry'] ?? '', $q['destinationPort'] ?? '',
            $q['incoterm'] ?? 'CIF', json_encode($q['items'] ?? []), (float) ($q['subtotalUSD'] ?? 0),
            (float) ($q['freightCostUSD'] ?? 0), (float) ($q['insuranceCostUSD'] ?? 0), (float) ($q['inspectionFeeUSD'] ?? 350),
            (float) ($q['discountUSD'] ?? 0), (float) ($q['totalUSD'] ?? 0), $q['status'] ?? 'Pending Admin Price',
            $q['notes'] ?? '', $q['paymentTerms'] ?? '', (int) ($q['estimatedDeliveryWeeks'] ?? 4),
            $q['validUntil'] ?? '', $q['assignedManager'] ?? 'Pending Admin Pricing'
        ]);
    json_response(['success' => true, 'id' => $id], 201);
}

if (preg_match('#^/quotes/([^/]+)$#', $route, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'PUT') {
        require_admin($pdo);
        $q = get_json_body();
        $fields = [];
        $vals = [];
        $allowed = ['status', 'notes', 'assignedManager', 'subtotalUSD', 'freightCostUSD', 'insuranceCostUSD', 'discountUSD', 'totalUSD', 'paymentTerms', 'validUntil'];
        foreach ($allowed as $col) {
            if (array_key_exists($col, $q)) {
                $fields[] = "`{$col}` = ?";
                $vals[] = $q[$col];
            }
        }
        if (array_key_exists('items', $q)) {
            $fields[] = '`items` = ?';
            $vals[] = json_encode($q['items']);
        }
        if ($fields) {
            $vals[] = $id;
            $pdo->prepare('UPDATE quotes SET ' . implode(', ', $fields) . ' WHERE id = ?')->execute($vals);
        }
        json_response(['success' => true]);
    }
    if ($method === 'DELETE') {
        require_admin($pdo);
        $pdo->prepare('DELETE FROM quotes WHERE id = ?')->execute([$id]);
        json_response(['success' => true]);
    }
}

// Certifications CRUD
if ($route === '/certifications' && $method === 'POST') {
    require_admin($pdo);
    $c = get_json_body();
    $id = $c['id'] ?? ('cert-' . (int) (microtime(true) * 1000));
    $pdo->prepare('REPLACE INTO certifications (id, name, issuer, code, issueDate, validUntil, accreditedBody, category, description, badgeCode, documentNumber) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([$id, $c['name'] ?? '', $c['issuer'] ?? '', $c['code'] ?? '', $c['issueDate'] ?? '', $c['validUntil'] ?? '', $c['accreditedBody'] ?? '', $c['category'] ?? '', $c['description'] ?? '', $c['badgeCode'] ?? '', $c['documentNumber'] ?? '']);
    json_response(['success' => true, 'id' => $id], 201);
}

if (preg_match('#^/certifications/([^/]+)$#', $route, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'PUT') {
        require_admin($pdo);
        $c = get_json_body();
        $pdo->prepare('UPDATE certifications SET name=?, issuer=?, code=?, issueDate=?, validUntil=?, accreditedBody=?, category=?, description=?, badgeCode=?, documentNumber=? WHERE id=?')
            ->execute([$c['name'] ?? '', $c['issuer'] ?? '', $c['code'] ?? '', $c['issueDate'] ?? '', $c['validUntil'] ?? '', $c['accreditedBody'] ?? '', $c['category'] ?? '', $c['description'] ?? '', $c['badgeCode'] ?? '', $c['documentNumber'] ?? '', $id]);
        json_response(['success' => true]);
    }
    if ($method === 'DELETE') {
        require_admin($pdo);
        $pdo->prepare('DELETE FROM certifications WHERE id = ?')->execute([$id]);
        json_response(['success' => true]);
    }
}

// Articles CRUD
if ($route === '/articles' && $method === 'POST') {
    $a = get_json_body();
    $admin = get_authenticated_admin($pdo);
    $id = $a['id'] ?? ('art-' . (int) (microtime(true) * 1000));
    $slug = $a['slug'] ?? strtolower(preg_replace('/[^a-z0-9]+/i', '-', (string) ($a['title'] ?? 'article')));
    $status = $admin ? ($a['status'] ?? 'Approved') : 'Pending Moderation';
    $pdo->prepare('REPLACE INTO articles (id, title, slug, excerpt, content, category, author, authorRole, date, readTime, status, tags, views) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([$id, $a['title'] ?? '', $slug, $a['excerpt'] ?? '', $a['content'] ?? '', $a['category'] ?? '', $a['author'] ?? '', $a['authorRole'] ?? 'Contributor', $a['date'] ?? gmdate('Y-m-d'), $a['readTime'] ?? '5 min read', $status, json_encode($a['tags'] ?? []), 0]);
    json_response(['success' => true, 'id' => $id, 'slug' => $slug, 'status' => $status], 201);
}

if (preg_match('#^/articles/([^/]+)$#', $route, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'PUT') {
        require_admin($pdo);
        $a = get_json_body();
        $fields = [];
        $vals = [];
        foreach (['title', 'slug', 'excerpt', 'content', 'category', 'author', 'authorRole', 'date', 'readTime', 'status'] as $col) {
            if (array_key_exists($col, $a)) {
                $fields[] = "`{$col}` = ?";
                $vals[] = $a[$col];
            }
        }
        if (array_key_exists('tags', $a)) {
            $fields[] = '`tags` = ?';
            $vals[] = json_encode($a['tags']);
        }
        if ($fields) {
            $vals[] = $id;
            $pdo->prepare('UPDATE articles SET ' . implode(', ', $fields) . ' WHERE id = ?')->execute($vals);
        }
        json_response(['success' => true]);
    }
    if ($method === 'DELETE') {
        require_admin($pdo);
        $pdo->prepare('DELETE FROM articles WHERE id = ?')->execute([$id]);
        json_response(['success' => true]);
    }
}

// FAQs CRUD
if ($route === '/faqs' && $method === 'POST') {
    require_admin($pdo);
    $f = get_json_body();
    $id = $f['id'] ?? ('faq-' . (int) (microtime(true) * 1000));
    $pdo->prepare('REPLACE INTO faqs (id, category, question, answer, tags) VALUES (?,?,?,?,?)')
        ->execute([$id, $f['category'] ?? 'General', $f['question'] ?? '', $f['answer'] ?? '', json_encode($f['tags'] ?? [])]);
    json_response(['success' => true, 'id' => $id], 201);
}

if (preg_match('#^/faqs/([^/]+)$#', $route, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'PUT') {
        require_admin($pdo);
        $f = get_json_body();
        $pdo->prepare('UPDATE faqs SET category=?, question=?, answer=?, tags=? WHERE id=?')
            ->execute([$f['category'] ?? 'General', $f['question'] ?? '', $f['answer'] ?? '', json_encode($f['tags'] ?? []), $id]);
        json_response(['success' => true]);
    }
    if ($method === 'DELETE') {
        require_admin($pdo);
        $pdo->prepare('DELETE FROM faqs WHERE id = ?')->execute([$id]);
        json_response(['success' => true]);
    }
}

// Careers & Applications
if ($route === '/careers' && $method === 'POST') {
    require_admin($pdo);
    $c = get_json_body();
    $id = $c['id'] ?? ('job-' . (int) (microtime(true) * 1000));
    $pdo->prepare('REPLACE INTO careers (id, title, department, location, type, experience, description, requirements, responsibilities, active) VALUES (?,?,?,?,?,?,?,?,?,?)')
        ->execute([$id, $c['title'] ?? '', $c['department'] ?? '', $c['location'] ?? '', $c['type'] ?? 'Full-time', $c['experience'] ?? '', $c['description'] ?? '', json_encode($c['requirements'] ?? []), json_encode($c['responsibilities'] ?? []), !empty($c['active']) ? 1 : 0]);
    json_response(['success' => true, 'id' => $id], 201);
}

if ($route === '/careers/apply' && $method === 'POST') {
    $a = get_json_body();
    $id = 'app-' . (int) (microtime(true) * 1000);
    $pdo->prepare('INSERT INTO job_applications (id, jobId, jobTitle, applicantName, email, phone, experienceYears, coverLetter, portfolioUrl, submittedAt, status) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([$id, $a['jobId'] ?? '', $a['jobTitle'] ?? '', $a['applicantName'] ?? '', $a['email'] ?? '', $a['phone'] ?? '', (float) ($a['experienceYears'] ?? 0), $a['coverLetter'] ?? '', $a['portfolioUrl'] ?? '', gmdate('c'), 'Under Review']);
    json_response(['success' => true, 'id' => $id], 201);
}

if (preg_match('#^/careers/applications/([^/]+)/status$#', $route, $m) && $method === 'PUT') {
    require_admin($pdo);
    $b = get_json_body();
    $pdo->prepare('UPDATE job_applications SET status = ? WHERE id = ?')->execute([$b['status'] ?? 'Reviewed', urldecode($m[1])]);
    json_response(['success' => true]);
}

if (preg_match('#^/careers/([^/]+)$#', $route, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'PUT') {
        require_admin($pdo);
        $c = get_json_body();
        $pdo->prepare('UPDATE careers SET title=?, department=?, location=?, type=?, experience=?, description=?, requirements=?, responsibilities=?, active=? WHERE id=?')
            ->execute([$c['title'] ?? '', $c['department'] ?? '', $c['location'] ?? '', $c['type'] ?? 'Full-time', $c['experience'] ?? '', $c['description'] ?? '', json_encode($c['requirements'] ?? []), json_encode($c['responsibilities'] ?? []), !empty($c['active']) ? 1 : 0, $id]);
        json_response(['success' => true]);
    }
    if ($method === 'DELETE') {
        require_admin($pdo);
        $pdo->prepare('DELETE FROM careers WHERE id = ?')->execute([$id]);
        json_response(['success' => true]);
    }
}

// Inquiries
if ($route === '/inquiries' && $method === 'POST') {
    $i = get_json_body();
    $id = $i['id'] ?? ('inq-' . (int) (microtime(true) * 1000));
    $pdo->prepare('INSERT INTO inquiries (id, fullName, email, phone, company, country, subject, message, productInterest, createdAt, status) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([$id, $i['fullName'] ?? $i['name'] ?? '', $i['email'] ?? '', $i['phone'] ?? '', $i['company'] ?? '', $i['country'] ?? '', $i['subject'] ?? 'Export Inquiry', $i['message'] ?? '', $i['productInterest'] ?? $i['commodity'] ?? 'General', $i['createdAt'] ?? gmdate('c'), 'New']);
    json_response(['success' => true, 'id' => $id], 201);
}

if (preg_match('#^/inquiries/([^/]+)$#', $route, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'PUT') {
        require_admin($pdo);
        $b = get_json_body();
        $pdo->prepare('UPDATE inquiries SET status = ? WHERE id = ?')->execute([$b['status'] ?? 'Reviewed', $id]);
        json_response(['success' => true]);
    }
    if ($method === 'DELETE') {
        require_admin($pdo);
        $pdo->prepare('DELETE FROM inquiries WHERE id = ?')->execute([$id]);
        json_response(['success' => true]);
    }
}

// SEO Metadata
if (preg_match('#^/seo/([^/]+)$#', $route, $m) && ($method === 'PUT' || $method === 'POST')) {
    require_admin($pdo);
    $pageKey = urldecode($m[1]);
    $b = get_json_body();
    $now = gmdate('c');
    $pdo->prepare('REPLACE INTO seo_metadata (pageKey, pageName, title, description, keywords, ogTitle, ogDescription, ogImage, twitterCard, canonicalUrl, updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([$pageKey, $b['pageName'] ?? $pageKey, $b['title'] ?? '', $b['description'] ?? '', $b['keywords'] ?? '', $b['ogTitle'] ?? ($b['title'] ?? ''), $b['ogDescription'] ?? ($b['description'] ?? ''), $b['ogImage'] ?? '', $b['twitterCard'] ?? 'summary_large_image', $b['canonicalUrl'] ?? '', $now]);
    json_response(['success' => true]);
}

// Chat Sessions & Messages
if ($route === '/chat/sessions' && $method === 'GET') {
    $rows = array_map(function ($s) {
        $s['tags'] = safe_json_decode($s['tags'] ?? '[]', []);
        return $s;
    }, $pdo->query('SELECT * FROM chat_sessions ORDER BY lastMessageTime DESC')->fetchAll());
    json_response($rows);
}

if ($route === '/chat/sessions' && $method === 'POST') {
    $b = get_json_body();
    $id = 'sess-' . (int) (microtime(true) * 1000);
    $now = gmdate('c');
    $initialMsg = (string) ($b['initialMessage'] ?? '');
    $pdo->prepare('INSERT INTO chat_sessions (id, contactIdentifier, customerName, customerEmail, customerCompany, customerCountry, status, priority, tags, adminNotes, assignedAgent, lastMessageText, lastMessageTime, unreadAdminCount, unreadCustomerCount) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([$id, $b['contactIdentifier'] ?? ($b['customerEmail'] ?? $id), $b['customerName'] ?? 'Visitor', $b['customerEmail'] ?? '', $b['customerCompany'] ?? '', $b['customerCountry'] ?? '', 'waiting_agent', 'normal', json_encode($b['tags'] ?? ['Storefront Inquiry']), '', 'Unassigned', $initialMsg, $now, 1, 0]);
    if ($initialMsg !== '') {
        $msgId = 'msg-' . (int) (microtime(true) * 1000);
        $pdo->prepare('INSERT INTO chat_messages (id, sessionId, sender, senderName, senderAvatar, message, text, timestamp, `read`, attachments) VALUES (?,?,?,?,?,?,?,?,?,?)')
            ->execute([$msgId, $id, 'customer', $b['customerName'] ?? 'Customer', strtoupper(substr((string) ($b['customerName'] ?? 'CU'), 0, 2)), $initialMsg, $initialMsg, $now, 0, '[]']);
    }
    json_response([
        'id' => $id,
        'customerName' => $b['customerName'] ?? 'Visitor',
        'customerEmail' => $b['customerEmail'] ?? '',
        'customerCompany' => $b['customerCompany'] ?? '',
        'customerCountry' => $b['customerCountry'] ?? '',
        'status' => 'waiting_agent',
        'priority' => 'normal',
        'tags' => $b['tags'] ?? ['Storefront Inquiry'],
        'lastMessageText' => $initialMsg,
        'lastMessageTime' => $now,
        'unreadAdminCount' => 1,
        'unreadCustomerCount' => 0,
    ]);
}

if (preg_match('#^/chat/sessions/([^/]+)/messages$#', $route, $m)) {
    $sessionId = urldecode($m[1]);
    if ($method === 'GET') {
        $stmt = $pdo->prepare('SELECT * FROM chat_messages WHERE sessionId = ? ORDER BY timestamp ASC');
        $stmt->execute([$sessionId]);
        $rows = array_map(function ($r) {
            $r['attachments'] = safe_json_decode($r['attachments'] ?? '[]', []);
            $r['suggestedPrompts'] = safe_json_decode($r['suggestedPrompts'] ?? '[]', []);
            return $r;
        }, $stmt->fetchAll());
        json_response($rows);
    }
    if ($method === 'POST') {
        $b = get_json_body();
        $sender = ($b['sender'] ?? 'customer') === 'agent' ? 'agent' : 'customer';
        if ($sender === 'agent') {
            require_admin($pdo);
        }
        $msgId = 'msg-' . (int) (microtime(true) * 1000);
        $now = gmdate('c');
        $text = (string) ($b['message'] ?? '');
        $pdo->prepare('INSERT INTO chat_messages (id, sessionId, sender, senderName, senderAvatar, message, text, timestamp, `read`, attachments) VALUES (?,?,?,?,?,?,?,?,?,?)')
            ->execute([$msgId, $sessionId, $sender, $b['senderName'] ?? 'Visitor', $b['senderAvatar'] ?? 'RB', $text, $text, $now, 0, json_encode($b['attachments'] ?? [])]);
        if ($sender === 'agent') {
            $pdo->prepare('UPDATE chat_sessions SET lastMessageText=?, lastMessageTime=?, status="active", unreadAdminCount=0, unreadCustomerCount=unreadCustomerCount+1 WHERE id=?')
                ->execute([$text, $now, $sessionId]);
        } else {
            $pdo->prepare('UPDATE chat_sessions SET lastMessageText=?, lastMessageTime=?, status="waiting_agent", unreadAdminCount=unreadAdminCount+1 WHERE id=?')
                ->execute([$text, $now, $sessionId]);
        }
        json_response(['success' => true, 'id' => $msgId]);
    }
}

if (preg_match('#^/chat/sessions/([^/]+)$#', $route, $m) && $method === 'PUT') {
    $sessionId = urldecode($m[1]);
    $b = get_json_body();
    if (($b['markRead'] ?? '') === 'admin' || isset($b['status']) || isset($b['priority']) || array_key_exists('adminNotes', $b) || isset($b['assignedAgent']) || isset($b['tags'])) {
        require_admin($pdo);
    }
    if (($b['markRead'] ?? '') === 'admin') {
        $pdo->prepare('UPDATE chat_sessions SET unreadAdminCount = 0 WHERE id = ?')->execute([$sessionId]);
    } elseif (($b['markRead'] ?? '') === 'customer') {
        $pdo->prepare('UPDATE chat_sessions SET unreadCustomerCount = 0 WHERE id = ?')->execute([$sessionId]);
    }
    foreach (['status', 'priority', 'adminNotes', 'assignedAgent'] as $col) {
        if (array_key_exists($col, $b)) {
            $pdo->prepare("UPDATE chat_sessions SET `{$col}` = ? WHERE id = ?")->execute([$b[$col], $sessionId]);
        }
    }
    if (isset($b['tags'])) {
        $pdo->prepare('UPDATE chat_sessions SET tags = ? WHERE id = ?')->execute([json_encode($b['tags']), $sessionId]);
    }
    json_response(['success' => true]);
}

// Database Stats & MySQL Export
if ($route === '/database/stats' && $method === 'GET') {
    require_admin($pdo);
    json_response(get_db_stats($pdo));
}

if ($route === '/database/export-mysql' && $method === 'GET') {
    require_admin($pdo);
    header('Content-Type: application/sql; charset=utf-8');
    header('Content-Disposition: attachment; filename="richmount_biofuels_mysql_backup_' . gmdate('Y-m-d') . '.sql"');
    echo "-- Richmount Biofuels MySQL Data Backup (" . gmdate('c') . ")\nSET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS = 0;\n\n";
    $exportTables = ['categories', 'products', 'quotes', 'certifications', 'articles', 'careers', 'job_applications', 'inquiries', 'chat_sessions', 'chat_messages', 'seo_metadata', 'faqs', 'site_content', 'social_links', 'media_assets', 'admin_users'];
    foreach ($exportTables as $table) {
        $rows = $pdo->query("SELECT * FROM `{$table}`")->fetchAll();
        foreach ($rows as $row) {
            $cols = implode(', ', array_map(fn($c) => "`{$c}`", array_keys($row)));
            $vals = implode(', ', array_map(fn($v) => $v === null ? 'NULL' : $pdo->quote((string) $v), array_values($row)));
            echo "REPLACE INTO `{$table}` ({$cols}) VALUES ({$vals});\n";
        }
    }
    echo "\nSET FOREIGN_KEY_CHECKS = 1;\n";
    exit;
}

json_response(['error' => 'Endpoint not found'], 404);
