<?php
declare(strict_types=1);

ini_set('display_errors', '0');
ini_set('log_errors', '1');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: private, no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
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
    error_log('Admission document retrieval failed: ' . $error->getMessage());
    respond(500, ['success' => false, 'message' => 'The server could not retrieve the document']);
});

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(405, ['success' => false, 'message' => 'Method not allowed']);
}

$token = $_GET['token'] ?? '';
if (!is_string($token) || !preg_match('/\A[a-f0-9]{64}\z/', $token)) {
    respond(404, ['success' => false, 'message' => 'Document not found']);
}

$storageDir = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'private_admission_uploads';
$documentPath = $storageDir . DIRECTORY_SEPARATOR . $token;
if (!is_file($documentPath) || !is_readable($documentPath)) {
    respond(404, ['success' => false, 'message' => 'Document not found']);
}

$fileInfo = finfo_open(FILEINFO_MIME_TYPE);
if ($fileInfo === false) {
    throw new RuntimeException('The fileinfo extension is unavailable');
}
$mimeType = finfo_file($fileInfo, $documentPath);
finfo_close($fileInfo);

$extensionsByMime = [
    'application/pdf' => 'pdf',
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
];
if (!is_string($mimeType) || !isset($extensionsByMime[$mimeType])) {
    respond(415, ['success' => false, 'message' => 'Unsupported document type']);
}

$contents = file_get_contents($documentPath);
if ($contents === false) {
    throw new RuntimeException('Unable to read stored admission document');
}

header('Content-Type: ' . $mimeType);
header('Content-Disposition: inline; filename="admission-document.' . $extensionsByMime[$mimeType] . '"');
header('Content-Length: ' . strlen($contents));
echo $contents;
