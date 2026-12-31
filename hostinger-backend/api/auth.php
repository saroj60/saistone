<?php
require_once __DIR__ . '/config.php';

$pdo = get_pdo();
ensure_default_admin($pdo);

$method = $_SERVER['REQUEST_METHOD'];
$body = read_json_body();
$action = $_GET['action'] ?? ($body['action'] ?? 'login');

if ($method === 'POST' && $action === 'login') {
    $username = trim((string) ($body['username'] ?? ''));
    $password = (string) ($body['password'] ?? '');

    if ($username === '' || $password === '') {
        json_response(['error' => 'Username and password are required'], 400);
    }

    $stmt = $pdo->prepare('SELECT username, password_hash FROM admin_users WHERE username = ? LIMIT 1');
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password_hash'])) {
        json_response(['error' => 'Invalid username or password'], 401);
    }

    json_response([
        'ok' => true,
        'username' => $user['username'],
        'token' => create_token($user['username']),
    ]);
}

if ($method === 'POST' && $action === 'change_password') {
    $currentUsername = require_auth();
    $newUsername = trim((string) ($body['username'] ?? $currentUsername));
    $newPassword = (string) ($body['password'] ?? '');

    if ($newUsername === '' || strlen($newPassword) < 6) {
        json_response(['error' => 'Valid username and password (min 6 chars) required'], 400);
    }

    $stmt = $pdo->prepare('UPDATE admin_users SET username = ?, password_hash = ? WHERE username = ?');
    $stmt->execute([$newUsername, password_hash($newPassword, PASSWORD_DEFAULT), $currentUsername]);

    json_response([
        'ok' => true,
        'username' => $newUsername,
        'token' => create_token($newUsername),
    ]);
}

json_response(['error' => 'Unsupported auth request'], 405);
