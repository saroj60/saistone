<?php
// SAI STONE HR Consultancy — Hostinger MySQL API Configuration
// Update these values with your Hostinger hPanel MySQL database credentials.

define('DB_HOST', 'localhost');
define('DB_NAME', 'YOUR_HOSTINGER_DB_NAME');
define('DB_USER', 'YOUR_HOSTINGER_DB_USER');
define('DB_PASS', 'YOUR_HOSTINGER_DB_PASSWORD');

// Change this to a long random secret string in production!
define('APP_SECRET', 'CHANGE_THIS_TO_A_RANDOM_64_CHAR_SECRET_BEFORE_DEPLOYING');

// Business notification email for new leads
define('NOTIFICATION_EMAIL', 'info@saistoneconsultancy.com');

// CORS & JSON headers
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: https://saistoneconsultancy.com');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function get_pdo(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    }
    return $pdo;
}

function json_response(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function read_json_body(): array {
    $raw = file_get_contents('php://input');
    $decoded = json_decode($raw ?: '{}', true);
    return is_array($decoded) ? $decoded : [];
}

function create_token(string $username): string {
    $payload = base64_encode(json_encode([
        'u' => $username,
        'exp' => time() + (60 * 60 * 24 * 7), // 7 days
    ]));
    $sig = hash_hmac('sha256', $payload, APP_SECRET);
    return $payload . '.' . $sig;
}

function require_auth(): string {
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!preg_match('/Bearer\s+(.+)/i', $header, $matches)) {
        json_response(['error' => 'Unauthorized: missing token'], 401);
    }
    $parts = explode('.', trim($matches[1]));
    if (count($parts) !== 2) {
        json_response(['error' => 'Unauthorized: invalid token format'], 401);
    }
    [$payload, $sig] = $parts;
    $expected = hash_hmac('sha256', $payload, APP_SECRET);
    if (!hash_equals($expected, $sig)) {
        json_response(['error' => 'Unauthorized: invalid signature'], 401);
    }
    $data = json_decode(base64_decode($payload), true);
    if (!$data || ($data['exp'] ?? 0) < time()) {
        json_response(['error' => 'Unauthorized: token expired'], 401);
    }
    return (string) $data['u'];
}

function ensure_default_admin(PDO $pdo): void {
    $count = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    if ($count === 0) {
        $stmt = $pdo->prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)');
        $stmt->execute(['info@saistoneconsultancy.com', password_hash('saistoneconsultancy@@2027', PASSWORD_DEFAULT)]);
    }
}
