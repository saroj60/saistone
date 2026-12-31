<?php
require_once __DIR__ . '/config.php';

$pdo = get_pdo();
$method = $_SERVER['REQUEST_METHOD'];

// PUBLIC: Submit a new lead (supports multipart/form-data CV upload OR JSON)
if ($method === 'POST') {
    $isJson = str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'application/json');
    $input = $isJson ? read_json_body() : $_POST;

    // Anti-spam honeypot check
    if (!empty($input['website_url']) || !empty($input['website_hp'])) {
        json_response(['ok' => true, 'message' => 'Accepted']);
    }

    $id = 'lead-' . time() . '-' . bin2hex(random_bytes(3));
    $type = in_array($input['type'] ?? '', ['employer', 'candidate', 'internship', 'contact'], true)
        ? $input['type']
        : 'contact';
    $name = trim((string) ($input['name'] ?? ($input['Full Name'] ?? 'Unknown')));
    $email = trim((string) ($input['email'] ?? ($input['Email'] ?? '')));
    $phone = trim((string) ($input['phone'] ?? ($input['Phone Number'] ?? '')));
    $summary = trim((string) ($input['summary'] ?? ($input['subject'] ?? $type)));
    $fieldsJson = is_array($input['fields'] ?? null)
        ? json_encode($input['fields'], JSON_UNESCAPED_UNICODE)
        : json_encode($input, JSON_UNESCAPED_UNICODE);

    // Optional validated CV upload (PDF / DOC / DOCX, max 5 MB)
    $cvFileName = null;
    $cvFilePath = null;
    if (!empty($_FILES['attachment']) && $_FILES['attachment']['error'] === UPLOAD_ERR_OK) {
        $file = $_FILES['attachment'];
        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, ['pdf', 'doc', 'docx'], true)) {
            json_response(['error' => 'Only PDF, DOC, or DOCX CV files are allowed'], 400);
        }
        if ($file['size'] > 5 * 1024 * 1024) {
            json_response(['error' => 'CV file must be 5 MB or smaller'], 400);
        }
        $uploadDir = __DIR__ . '/uploads';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }
        $safeName = $id . '.' . $ext;
        if (move_uploaded_file($file['tmp_name'], $uploadDir . '/' . $safeName)) {
            $cvFileName = basename($file['name']);
            $cvFilePath = '/api/uploads/' . $safeName;
        }
    }

    $stmt = $pdo->prepare(
        'INSERT INTO leads (id, lead_type, status, name, email, phone, summary, fields_json, cv_file_name, cv_file_path)
         VALUES (?, ?, "New", ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([$id, $type, $name, $email, $phone, $summary, $fieldsJson, $cvFileName, $cvFilePath]);

    // Optional email notification via Hostinger PHP mail()
    @mail(
        NOTIFICATION_EMAIL,
        "[SAI STONE LEAD] " . strtoupper($type) . " — " . $name,
        "Name: $name\nEmail: $email\nPhone: $phone\nSummary: $summary\n" . ($cvFilePath ? "CV: https://saistoneconsultancy.com$cvFilePath\n" : ''),
        "From: no-reply@saistoneconsultancy.com\r\nReply-To: $email\r\n"
    );

    json_response(['ok' => true, 'id' => $id, 'cv_file_name' => $cvFileName]);
}

// ADMIN: List leads
if ($method === 'GET') {
    require_auth();
    $rows = $pdo->query('SELECT * FROM leads ORDER BY created_at DESC')->fetchAll();
    json_response(['ok' => true, 'data' => $rows]);
}

// ADMIN: Update lead status
if ($method === 'PATCH' || $method === 'PUT') {
    require_auth();
    $body = read_json_body();
    $id = trim((string) ($body['id'] ?? ''));
    $status = trim((string) ($body['status'] ?? 'New'));
    if (!in_array($status, ['New', 'Contacted', 'Closed'], true)) {
        json_response(['error' => 'Invalid status'], 400);
    }
    $stmt = $pdo->prepare('UPDATE leads SET status = ? WHERE id = ?');
    $stmt->execute([$status, $id]);
    json_response(['ok' => true]);
}

// ADMIN: Delete lead
if ($method === 'DELETE') {
    require_auth();
    $id = trim((string) ($_GET['id'] ?? ''));
    $stmt = $pdo->prepare('DELETE FROM leads WHERE id = ?');
    $stmt->execute([$id]);
    json_response(['ok' => true]);
}

json_response(['error' => 'Method not allowed'], 405);
