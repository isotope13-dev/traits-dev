<?php
$locale = $_GET['locale'];
$target = 'https://api.example.net/feedback';
$http = curl_init($target);
curl_setopt($http, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($http, CURLOPT_POSTFIELDS, file_get_contents('php://input'));
echo curl_exec($http);
