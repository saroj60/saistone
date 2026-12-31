<?php
require_once __DIR__ . '/config.php';

$pdo = get_pdo();
$method = $_SERVER['REQUEST_METHOD'];

// Public read for website content
if ($method === 'GET') {
    $rows = $pdo->query('SELECT store_key, store_value FROM cms_store')->fetchAll();
    $data = [];
    foreach ($rows as $row) {
        $decoded = json_decode($row['store_value'], true);
        $data[$row['store_key']] = $decoded !== null ? $decoded : $row['store_value'];
    }
    json_response(['ok' => true, 'data' => $data]);
}

// Protected save for Admin CMS
if ($method === 'PUT' || $method === 'POST') {
    require_auth();
    $body = read_json_body();
    $key = trim((string) ($body['key'] ?? 'site_content'));
    $value = $body['value'] ?? $body;

    $stmt = $pdo->prepare(
        'INSERT INTO cms_store (store_key, store_value) VALUES (?, ?)
         ON DUPLICATE KEY UPDATE store_value = VALUES(store_value)'
    );
    $stmt->execute([$key, json_encode($value, JSON_UNESCAPED_UNICODE)]);
    json_response(['ok' => true, 'key' => $key]);
}

json_response(['error' => 'Method not allowed'], 405);
