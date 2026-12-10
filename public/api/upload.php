<?php
declare(strict_types=1);

ini_set('display_errors', '0');
ini_set('log_errors', '1');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

set_error_handler(static function (int $severity, string $message, string $file, int $line): bool {
    if (!(error_reporting() & $severity)) {
        return false;
    }

    throw new ErrorException($message, 0, $severity, $file, $line);
});

set_exception_handler(static function (Throwable $error): void {
    error_log('Admission upload failed: ' . $error->getMessage());
    respond(500, ['success' => false, 'message' => 'The server could not store the documents']);
});

$allowedOrigins = [
    'http://localhost:5173',
    'https://msspublicschool.org',
    'https://www.msspublicschool.org',
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
header('Vary: Origin');

if ($origin !== '' && !in_array($origin, $allowedOrigins, true)) {
    respond(403, ['success' => false, 'message' => 'Cross-origin uploads are not allowed']);
}

if ($origin !== '') {
    header('Access-Control-Allow-Origin: ' . $origin);
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Max-Age: 600');
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['success' => false, 'message' => 'Method not allowed']);
}

$maxFileSize = 5 * 1024 * 1024;
$maxRequestSize = 11 * 1024 * 1024;
if (isset($_SERVER['CONTENT_LENGTH']) && (int) $_SERVER['CONTENT_LENGTH'] > $maxRequestSize) {
    respond(413, ['success' => false, 'message' => 'The total document upload exceeds 10 MB']);
}

$allowedTypes = [
    'birthCertificate' => [
        'pdf' => 'application/pdf',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png' => 'image/png',
    ],
    'passportPhoto' => [
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png' => 'image/png',
    ],
];

$storageDir = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'private_admission_uploads';
if (!is_dir($storageDir) && !mkdir($storageDir, 0700, true) && !is_dir($storageDir)) {
    throw new RuntimeException('Unable to create private admission storage');
}
if (!is_writable($storageDir)) {
    throw new RuntimeException('Private admission storage is not writable');
}

$preparedFiles = [];
foreach ($allowedTypes as $field => $extensions) {
    if (!isset($_FILES[$field]) || !is_array($_FILES[$field])) {
        respond(400, ['success' => false, 'message' => "Missing or invalid $field"]);
    }

    $file = $_FILES[$field];
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $status = in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) ? 413 : 400;
        respond($status, ['success' => false, 'message' => "Missing or invalid $field"]);
    }
    if ($file['size'] > $maxFileSize) {
        respond(413, ['success' => false, 'message' => "$field exceeds 5 MB"]);
    }

    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if (!isset($extensions[$extension]) || !is_uploaded_file($file['tmp_name'])) {
        respond(400, ['success' => false, 'message' => "Invalid file for $field"]);
    }

    $fileInfo = finfo_open(FILEINFO_MIME_TYPE);
    if ($fileInfo === false) {
        throw new RuntimeException('The fileinfo extension is unavailable');
    }
    $mimeType = finfo_file($fileInfo, $file['tmp_name']);
    finfo_close($fileInfo);
    if ($mimeType !== $extensions[$extension]) {
        respond(400, ['success' => false, 'message' => "Invalid file content for $field"]);
    }

    $preparedFiles[$field] = $file['tmp_name'];
}

$storedTokens = [];
$urls = [];
foreach ($preparedFiles as $field => $temporaryPath) {
    $token = bin2hex(random_bytes(32));
    $target = $storageDir . DIRECTORY_SEPARATOR . $token;
    if (!move_uploaded_file($temporaryPath, $target)) {
        foreach ($storedTokens as $storedToken) {
            unlink($storageDir . DIRECTORY_SEPARATOR . $storedToken);
        }
        respond(500, ['success' => false, 'message' => "Failed to store $field"]);
    }
    if (!chmod($target, 0600)) {
        unlink($target);
        foreach ($storedTokens as $storedToken) {
            unlink($storageDir . DIRECTORY_SEPARATOR . $storedToken);
        }
        respond(500, ['success' => false, 'message' => "Failed to secure $field"]);
    }

    $storedTokens[] = $token;
    $urls[$field] = '/api/document.php?token=' . $token;
}

respond(200, ['success' => true, 'urls' => $urls]);
