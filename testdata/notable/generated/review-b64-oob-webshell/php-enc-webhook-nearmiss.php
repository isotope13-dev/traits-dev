<?php
$key = base64_decode('MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=');
$body = file_get_contents('php://input');
$plain = openssl_decrypt(base64_decode($body), 'aes-256-cbc', $key, OPENSSL_RAW_DATA, substr($key, 0, 16));
if ($plain !== false) {
    $data = json_decode($plain, true);
    echo base64_encode(openssl_encrypt(json_encode(['ok' => isset($data['id'])]), 'aes-256-cbc', $key, OPENSSL_RAW_DATA, substr($key, 0, 16)));
}
