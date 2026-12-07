<?php
$http = curl_init($_REQUEST['destination']);
curl_setopt($http, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($http, CURLOPT_POSTFIELDS, file_get_contents('php://input'));
echo curl_exec($http);
