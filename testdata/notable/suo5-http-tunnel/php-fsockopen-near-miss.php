<?php
header('X-Accel-Buffering: no');
$fp = fsockopen('127.0.0.1', 80, $errno, $errstr, 3);
echo $fp ? "ok" : "fail";
