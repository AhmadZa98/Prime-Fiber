<?php
/**
 * API استقبال طلب اشتراك وإرساله إلى تيليجرام.
 * يطابق سلوك api/send-subscribe.js (النسخة serverless).
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$configFile = __DIR__ . '/telegram_secret.php';
if (!is_file($configFile)) {
    http_response_code(500);
    echo json_encode(['error' => 'Server configuration error']);
    exit;
}
require $configFile;

if (!defined('TELEGRAM_BOT_TOKEN') || !TELEGRAM_BOT_TOKEN || !defined('TELEGRAM_CHAT_IDS') || !is_array(TELEGRAM_CHAT_IDS) || count(TELEGRAM_CHAT_IDS) === 0) {
    http_response_code(500);
    echo json_encode(['error' => 'Server configuration error']);
    exit;
}

function escapeHtml($str) {
    if (!is_string($str)) return '';
    return htmlspecialchars(trim($str), ENT_QUOTES, 'UTF-8');
}

function sanitize($value, $maxLen = 500) {
    if (!is_string($value)) return '';
    return mb_substr(escapeHtml($value), 0, $maxLen);
}

$rawInput = file_get_contents('php://input');
$body = json_decode($rawInput, true);
if (!is_array($body)) {
    $body = [];
}

$planName = sanitize($body['planName'] ?? 'لم تحدد', 100);
$name = sanitize($body['name'] ?? '', 200);
$phone = sanitize($body['phone'] ?? '', 50);
$address = sanitize($body['address'] ?? '', 300);

if ($name === '' || $phone === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Name and phone are required']);
    exit;
}

$text = "🆕 <b>طلب اشتراك جديد</b>\n\n";
$text .= "<b>الباقة:</b> " . $planName . "\n";
$text .= "<b>الاسم:</b> " . $name . "\n";
$text .= "<b>الهاتف:</b> " . $phone . "\n";
$text .= "<b>المدينة / المنطقة:</b> " . $address;

$url = 'https://api.telegram.org/bot' . TELEGRAM_BOT_TOKEN . '/sendMessage';
$payload = [
    'text' => $text,
    'parse_mode' => 'HTML',
];

$anyOk = false;
foreach (TELEGRAM_CHAT_IDS as $chatId) {
    $payload['chat_id'] = $chatId;
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($payload),
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
    ]);
    $response = curl_exec($ch);
    curl_close($ch);
    if ($response !== false) {
        $data = json_decode($response, true);
        if (!empty($data['ok'])) {
            $anyOk = true;
        }
    }
}

if (!$anyOk) {
    http_response_code(502);
    echo json_encode(['error' => 'Failed to send']);
    exit;
}

http_response_code(200);
echo json_encode(['success' => true]);
