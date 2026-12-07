<?php
$http = curl_init();
curl_setopt($http, CURLOPT_URL, $_REQUEST['destination']);
curl_exec($http);
