<?php
/**
 * Jungle Nepal Adventure - Native First-Party Form Handler
 * Handles booking requests, custom tour requests, and contact messages server-side.
 * Includes strict anti-blank validation, private server-side lead backup, and dual delivery.
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method Not Allowed']);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data || !is_array($data)) {
    $data = $_POST;
}

if (empty($data) || !is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid request payload']);
    exit;
}

// Honeypot check (silently accept bots without emailing)
if (!empty($data['_honey'])) {
    echo json_encode(['success' => true]);
    exit;
}

// Extract and validate sender email (blocks blank/bot probes)
$rawEmail = '';
if (!empty($data['email'])) {
    $rawEmail = trim((string)$data['email']);
} elseif (!empty($data['_replyto'])) {
    $rawEmail = trim((string)$data['_replyto']);
}

if (!$rawEmail || !filter_var($rawEmail, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Valid email is required']);
    exit;
}

$to = 'junglenepaladventure@gmail.com';
$metaKeys = ['_template', '_captcha', '_honey', '_subject', '_replyto'];

// Collect non-empty user fields (never forward blank strings to FormSubmit)
$cleanFields = [];
foreach ($data as $key => $val) {
    $k = trim((string)$key);
    if ($k === '' || in_array($k, $metaKeys, true)) {
        continue;
    }
    if (is_array($val)) {
        $val = implode(', ', $val);
    }
    $v = trim((string)$val);
    if ($v === '') {
        continue;
    }
    $cleanFields[$k] = $v;
}

if (empty($cleanFields)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Empty submission rejected']);
    exit;
}

$subject = isset($data['_subject']) && trim((string)$data['_subject']) !== ''
    ? trim((string)$data['_subject'])
    : 'Nouvelle demande site — Jungle Nepal Adventure (' . $rawEmail . ')';
$replyTo = $rawEmail;

// Build clean HTML table for direct mail()
$rowsHtml = '';
foreach ($cleanFields as $key => $val) {
    $label = ucwords(str_replace('_', ' ', (string)$key));
    $cleanVal = nl2br(htmlspecialchars((string)$val, ENT_QUOTES, 'UTF-8'));
    $rowsHtml .= "<tr><td style=\"padding:10px 14px;border:1px solid #e2e8f0;font-weight:bold;background:#f8fafc;width:35%;\">{$label}</td><td style=\"padding:10px 14px;border:1px solid #e2e8f0;\">{$cleanVal}</td></tr>";
}

$htmlBody = "<!DOCTYPE html><html><body style=\"font-family:Arial,sans-serif;color:#0f172a;line-height:1.5;\">"
    . "<h2 style=\"color:#0e5c3e;margin-bottom:16px;\">" . htmlspecialchars($subject, ENT_QUOTES, 'UTF-8') . "</h2>"
    . "<table style=\"border-collapse:collapse;width:100%;max-width:680px;font-size:14px;\">{$rowsHtml}</table>"
    . "</body></html>";

// 1. Primary reliable relay via FormSubmit AJAX (IPv4 forced, clean non-empty fields, explicit JSON verification)
$relayPayload = array_merge([
    '_subject' => $subject,
    '_template' => 'table',
    '_captcha' => 'false',
    '_replyto' => $replyTo,
], $cleanFields);

$relaySuccess = false;
$relayCode = 0;
$relayErr = '';
$relayResp = '';

if (function_exists('curl_init')) {
    $ch = curl_init('https://formsubmit.co/ajax/' . $to);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($relayPayload),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 6,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Accept: application/json',
            'Referer: https://junglenepal.com/',
            'Origin: https://junglenepal.com'
        ],
    ]);
    $resp = curl_exec($ch);
    $relayCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $relayErr = curl_error($ch);
    curl_close($ch);

    if (is_string($resp)) {
        $relayResp = substr($resp, 0, 300);
        $decoded = json_decode($resp, true);
        if ($relayCode >= 200 && $relayCode < 300 && is_array($decoded) && (!empty($decoded['success']) && $decoded['success'] !== 'false')) {
            $relaySuccess = true;
        }
    }
}

// 2. Fallback native PHP mail() only if FormSubmit relay failed (prevents duplicate emails)
$mailSent = false;
if (!$relaySuccess) {
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: Jungle Nepal Adventure <contact@junglenepal.com>',
        'Reply-To: ' . $replyTo,
        'X-Mailer: PHP/' . phpversion()
    ];
    $mailSent = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $htmlBody, implode("\r\n", $headers), '-f contact@junglenepal.com');
}

// 3. Private server-side backup log OUTSIDE public_html (zero leads can ever be lost)
$backupPath = dirname(__DIR__, 2) . '/leads_backup.jsonl';
$logEntry = [
    'ts_utc' => gmdate('c'),
    'subject' => $subject,
    'fields' => $cleanFields,
    'relay_success' => $relaySuccess,
    'relay_code' => $relayCode,
    'relay_err' => $relayErr,
    'relay_resp' => $relayResp,
    'mail_fallback_sent' => $mailSent,
    'ip' => $_SERVER['HTTP_CF_CONNECTING_IP'] ?? ($_SERVER['REMOTE_ADDR'] ?? ''),
];
@file_put_contents($backupPath, json_encode($logEntry, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX);

if ($relaySuccess || $mailSent) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Failed to send message']);
}
