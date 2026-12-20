<?php
/**
 * Jungle Nepal Adventure - Native First-Party Form Handler
 * Primary delivery: Cloudflare Email Sending Worker (SPF + DKIM + DMARC, < 1s, zero ads)
 * Backup #1: Automatic FormSubmit relay fallback (only if primary fails)
 * Backup #2: Private server-side archive outside public_html (/leads_backup.jsonl)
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

// Collect non-empty user fields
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

// Build clean branded HTML & plain-text bodies
$rowsHtml = '';
$plainLines = [$subject, str_repeat('-', 50)];
foreach ($cleanFields as $key => $val) {
    $label = ucwords(str_replace('_', ' ', (string)$key));
    $cleanVal = nl2br(htmlspecialchars((string)$val, ENT_QUOTES, 'UTF-8'));
    $rowsHtml .= "<tr>"
        . "<td style=\"padding:11px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;background:#f8fafc;color:#334155;width:34%;vertical-align:top;\">"
        . htmlspecialchars($label, ENT_QUOTES, 'UTF-8') . "</td>"
        . "<td style=\"padding:11px 14px;border-bottom:1px solid #e2e8f0;color:#0f172a;vertical-align:top;\">{$cleanVal}</td>"
        . "</tr>";
    $plainLines[] = "{$label}: {$val}";
}
$plainLines[] = str_repeat('-', 50);
$plainLines[] = "Répondre directement à cet email pour écrire au voyageur ({$replyTo}).";
$textBody = implode("\n", $plainLines);

$safeSubject = htmlspecialchars($subject, ENT_QUOTES, 'UTF-8');
$safeReply = htmlspecialchars($replyTo, ENT_QUOTES, 'UTF-8');
$htmlBody = "<!DOCTYPE html><html lang=\"fr\"><body style=\"margin:0;padding:24px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#0f172a;line-height:1.5;\">"
    . "<div style=\"max-width:660px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;\">"
    . "<div style=\"background:#09422b;padding:20px 24px;\">"
    . "<p style=\"margin:0;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#a7f3d0;font-weight:700;\">Jungle Nepal Adventure — Site Web</p>"
    . "<h1 style=\"margin:6px 0 0;font-size:18px;color:#ffffff;font-weight:800;\">{$safeSubject}</h1>"
    . "</div>"
    . "<div style=\"padding:20px 24px;\">"
    . "<table style=\"border-collapse:collapse;width:100%;font-size:14px;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;\">{$rowsHtml}</table>"
    . "<p style=\"margin:18px 0 0;font-size:12px;color:#64748b;\">Astuce : clique directement sur <strong>Répondre</strong> pour écrire à <a href=\"mailto:{$safeReply}\" style=\"color:#0e8354;font-weight:600;\">{$safeReply}</a>.</p>"
    . "</div></div></body></html>";

// 1. Primary delivery: Cloudflare Email Sending Worker (authenticated SPF + DKIM + DMARC)
$cfSuccess = false;
$cfCode = 0;
$cfErr = '';
$cfMessageId = null;
$cfResp = '';

$mailerCfgPath = __DIR__ . '/mailer-config.php';
$mailerCfg = file_exists($mailerCfgPath) ? @include($mailerCfgPath) : null;

if (function_exists('curl_init') && is_array($mailerCfg) && !empty($mailerCfg['endpoint']) && !empty($mailerCfg['secret'])) {
    $cfPayload = [
        'subject' => $subject,
        'replyTo' => $replyTo,
        'html' => $htmlBody,
        'text' => $textBody,
    ];
    $ch = curl_init((string)$mailerCfg['endpoint']);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($cfPayload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Accept: application/json',
            'X-Mailer-Secret: ' . (string)$mailerCfg['secret'],
        ],
    ]);
    $resp = curl_exec($ch);
    $cfCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $cfErr = curl_error($ch);
    curl_close($ch);

    if (is_string($resp)) {
        $cfResp = substr($resp, 0, 300);
        $decoded = json_decode($resp, true);
        if ($cfCode >= 200 && $cfCode < 300 && is_array($decoded) && !empty($decoded['success'])) {
            $cfSuccess = true;
            $cfMessageId = $decoded['messageId'] ?? null;
        }
    }
}

// 2. Fallback relay ONLY if Cloudflare Email Sending failed (zero duplicates)
$fallbackSuccess = false;
$fallbackCode = 0;
$fallbackErr = '';

if (!$cfSuccess && function_exists('curl_init')) {
    $relayPayload = array_merge([
        '_subject' => $subject,
        '_template' => 'table',
        '_captcha' => 'false',
        '_replyto' => $replyTo,
    ], $cleanFields);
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
    $fallbackCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $fallbackErr = curl_error($ch);
    curl_close($ch);
    if ($fallbackCode >= 200 && $fallbackCode < 300) {
        $fallbackSuccess = true;
    }
}

// 3. Private server-side archive OUTSIDE public_html (zero leads can ever be lost)
$backupPath = dirname(__DIR__, 2) . '/leads_backup.jsonl';
$logEntry = [
    'ts_utc' => gmdate('c'),
    'subject' => $subject,
    'fields' => $cleanFields,
    'cf_success' => $cfSuccess,
    'cf_code' => $cfCode,
    'cf_message_id' => $cfMessageId,
    'cf_err' => $cfErr,
    'cf_resp' => $cfSuccess ? '' : $cfResp,
    'fallback_used' => !$cfSuccess,
    'fallback_success' => $fallbackSuccess,
    'fallback_code' => $fallbackCode,
    'fallback_err' => $fallbackErr,
    'ip' => $_SERVER['HTTP_CF_CONNECTING_IP'] ?? ($_SERVER['REMOTE_ADDR'] ?? ''),
];
@file_put_contents($backupPath, json_encode($logEntry, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX);

if ($cfSuccess || $fallbackSuccess) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Failed to send message']);
}
