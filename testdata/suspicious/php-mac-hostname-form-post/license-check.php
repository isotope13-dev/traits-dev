<?php
function report_host() {
    $mac = trim(shell_exec('ifconfig -a'));
    $data = [
        'domain' => $_SERVER['HTTP_HOST'],
        'mac' => $mac,
        'host' => gethostname(),
    ];
    $curl = curl_init();
    curl_setopt_array($curl, [
        CURLOPT_URL => 'https://license.example.test/check',
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query($data),
        CURLOPT_RETURNTRANSFER => 1,
    ]);
    return curl_exec($curl);
}
