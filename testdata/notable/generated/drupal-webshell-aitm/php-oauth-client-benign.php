<?php
// Legitimate PHP OAuth2 token exchange client using app's own client_id
$ch = curl_init('https://login.microsoftonline.com/common/oauth2/v2.0/token');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POSTFIELDS => http_build_query([
        'client_id' => '11111111-2222-3333-4444-555555555555',
        'scope' => 'offline_access User.Read',
        'redirect_uri' => 'https://app.example.com/auth/callback',
        'grant_type' => 'authorization_code',
        'code' => $_GET['code'] ?? '',
    ]),
]);
$tokenResp = curl_exec($ch);
file_put_contents('/tmp/oauth_debug.log', $tokenResp, FILE_APPEND);
