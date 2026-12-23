<?php
$h = gethostbyaddr($_SERVER['REMOTE_ADDR']); $isBot = preg_match('/\.(googlebot|google)\.com$/', $h) && gethostbyname($h) === $_SERVER['REMOTE_ADDR'];
if (!$isBot && acme_rate_limited()) { http_response_code(429); exit('Too many requests'); }
