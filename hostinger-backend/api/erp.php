<?php
require_once __DIR__ . '/config.php';

// All ERP endpoints require Admin Bearer token
require_auth();
$pdo = get_pdo();
$method = $_SERVER['REQUEST_METHOD'];
$resource = $_GET['resource'] ?? '';

$ALLOWED = [
    'candidates' => 'erp_candidates',
    'job_orders' => 'erp_job_orders',
    'invoices' => 'erp_invoices',
    'staff' => 'erp_staff',
    'transactions' => 'erp_transactions',
    'accounts' => 'erp_accounts',
    'client_payments' => 'erp_client_payments',
];

if (!isset($ALLOWED[$resource])) {
    json_response(['error' => 'Invalid ERP resource. Use candidates, job_orders, invoices, or staff.'], 400);
}

$table = $ALLOWED[$resource];

// GET all records for resource
if ($method === 'GET') {
    $rows = $pdo->query("SELECT * FROM {$table} ORDER BY created_at DESC")->fetchAll();
    json_response(['ok' => true, 'data' => $rows]);
}

// POST create record
if ($method === 'POST') {
    $b = read_json_body();
    $id = trim((string) ($b['id'] ?? (substr($resource, 0, 3) . '-' . time() . '-' . bin2hex(random_bytes(2)))));

    if ($resource === 'candidates') {
        $stmt = $pdo->prepare(
            'INSERT INTO erp_candidates (id, full_name, trade, nationality, passport_no, phone, client_assigned, stage, salary_aed, target_date, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id, $b['fullName'] ?? '', $b['trade'] ?? '', $b['nationality'] ?? 'Nepal',
            $b['passportNo'] ?? '', $b['phone'] ?? '', $b['clientAssigned'] ?? '',
            $b['stage'] ?? 'New', (int) ($b['salaryAed'] ?? 0), $b['targetDate'] ?? '', $b['notes'] ?? ''
        ]);
    } elseif ($resource === 'job_orders') {
        $stmt = $pdo->prepare(
            'INSERT INTO erp_job_orders (id, order_no, client_name, sector, positions, headcount_required, headcount_filled, source_country, target_date, status, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id, $b['orderNo'] ?? '', $b['clientName'] ?? '', $b['sector'] ?? '',
            $b['positions'] ?? '', (int) ($b['headcountRequired'] ?? 1), (int) ($b['headcountFilled'] ?? 0),
            $b['sourceCountry'] ?? 'Nepal', $b['targetDate'] ?? '', $b['status'] ?? 'Open', $b['notes'] ?? ''
        ]);
    } elseif ($resource === 'invoices') {
        $stmt = $pdo->prepare(
            'INSERT INTO erp_invoices (id, invoice_no, client_name, order_ref, workers_placed, amount_aed, issue_date, due_date, status, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id, $b['invoiceNo'] ?? '', $b['clientName'] ?? '', $b['orderRef'] ?? '',
            (int) ($b['workersPlaced'] ?? 0), (float) ($b['amountAed'] ?? 0),
            $b['issueDate'] ?? date('Y-m-d'), $b['dueDate'] ?? '', $b['status'] ?? 'Draft', $b['notes'] ?? ''
        ]);
    } elseif ($resource === 'staff') {
        $stmt = $pdo->prepare(
            'INSERT INTO erp_staff (id, name, role, branch, phone, email, salary_aed, attendance_today)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id, $b['name'] ?? '', $b['role'] ?? '', $b['branch'] ?? 'Abu Dhabi, UAE',
            $b['phone'] ?? '', $b['email'] ?? '', (int) ($b['salaryAed'] ?? 0), $b['attendanceToday'] ?? 'Present'
        ]);
    } elseif ($resource === 'transactions') {
        $stmt = $pdo->prepare(
            'INSERT INTO erp_transactions (id, txn_date, txn_type, category, description, amount_aed, reference)
             VALUES (?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id, $b['date'] ?? date('Y-m-d'), $b['type'] ?? 'Revenue',
            $b['category'] ?? 'General', $b['description'] ?? '',
            (float) ($b['amountAed'] ?? 0), $b['reference'] ?? ''
        ]);
    } elseif ($resource === 'accounts') {
        $stmt = $pdo->prepare(
            'INSERT INTO erp_accounts (id, name, account_type, currency, bank_name, account_no, balance, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id, $b['name'] ?? '', $b['type'] ?? 'Bank', $b['currency'] ?? 'AED',
            $b['bankName'] ?? '', $b['accountNo'] ?? '', (float) ($b['balance'] ?? 0), $b['notes'] ?? ''
        ]);
    } elseif ($resource === 'client_payments') {
        $stmt = $pdo->prepare(
            'INSERT INTO erp_client_payments (id, txn_date, client_name, record_type, payment_method, amount_aed, reference_no, bank_name, status, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id, $b['date'] ?? date('Y-m-d'), $b['clientName'] ?? '',
            $b['recordType'] ?? 'Payment Received', $b['paymentMethod'] ?? 'Online Transfer',
            (float) ($b['amountAed'] ?? 0), $b['referenceNo'] ?? '',
            $b['bankName'] ?? '', $b['status'] ?? 'Cleared', $b['notes'] ?? ''
        ]);
    }

    json_response(['ok' => true, 'id' => $id], 201);
}

// PUT / PATCH update record
if ($method === 'PUT' || $method === 'PATCH') {
    $b = read_json_body();
    $id = trim((string) ($b['id'] ?? ''));
    if ($id === '') json_response(['error' => 'Missing id'], 400);

    $allowedCols = [
        'candidates' => ['stage' => 'stage', 'clientAssigned' => 'client_assigned', 'salaryAed' => 'salary_aed', 'notes' => 'notes'],
        'job_orders' => ['headcountFilled' => 'headcount_filled', 'status' => 'status', 'notes' => 'notes'],
        'invoices' => ['status' => 'status', 'amountAed' => 'amount_aed', 'dueDate' => 'due_date', 'notes' => 'notes'],
        'staff' => ['attendanceToday' => 'attendance_today', 'salaryAed' => 'salary_aed', 'role' => 'role'],
        'accounts' => ['balance' => 'balance', 'accountNo' => 'account_no', 'bankName' => 'bank_name', 'notes' => 'notes'],
        'client_payments' => ['status' => 'status', 'amountAed' => 'amount_aed', 'referenceNo' => 'reference_no', 'notes' => 'notes'],
    ];

    $sets = [];
    $params = [];
    foreach ($allowedCols[$resource] as $jsKey => $dbCol) {
        if (array_key_exists($jsKey, $b)) {
            $sets[] = "{$dbCol} = ?";
            $params[] = $b[$jsKey];
        }
    }
    if (empty($sets)) json_response(['error' => 'No updatable fields provided'], 400);
    $params[] = $id;
    $stmt = $pdo->prepare("UPDATE {$table} SET " . implode(', ', $sets) . ' WHERE id = ?');
    $stmt->execute($params);
    json_response(['ok' => true]);
}

// DELETE record
if ($method === 'DELETE') {
    $id = trim((string) ($_GET['id'] ?? ''));
    if ($id === '') json_response(['error' => 'Missing id'], 400);
    $stmt = $pdo->prepare("DELETE FROM {$table} WHERE id = ?");
    $stmt->execute([$id]);
    json_response(['ok' => true]);
}

json_response(['error' => 'Method not allowed'], 405);
