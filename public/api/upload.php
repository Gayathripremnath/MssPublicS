<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$maxSize = 5 * 1024 * 1024;
$allowed = [
    'birthCertificate' => ['pdf' => 'application/pdf', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png'],
    'passportPhoto' => ['jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png'],
];

$uploadDir = __DIR__ . '/uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

$urls = [];
foreach ($allowed as $field => $types) {
    if (!isset($_FILES[$field]) || $_FILES[$field]['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => "Missing or invalid $field"]);
        exit;
    }
    $file = $_FILES[$field];
    if ($file['size'] > $maxSize) {
        http_response_code(413);
        echo json_encode(['success' => false, 'message' => "$field exceeds 5 MB"]);
        exit;
    }
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if (!isset($types[$ext])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => "Invalid file type for $field"]);
        exit;
    }
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime = finfo_file($finfo, $file['tmp_name']);
    finfo_close($finfo);
    if ($mime !== $types[$ext]) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => "MIME mismatch for $field"]);
        exit;
    }
    $name = bin2hex(random_bytes(16)) . '.' . $ext;
    $target = $uploadDir . $name;
    if (!move_uploaded_file($file['tmp_name'], $target)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => "Failed to store $field"]);
        exit;
    }
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'];
    $base = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/');
    $urls[$field] = $scheme . '://' . $host . $base . '/uploads/' . $name;
}

echo json_encode(['success' => true, 'urls' => $urls]);
