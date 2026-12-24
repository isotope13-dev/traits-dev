<?php
// starts a queue worker from CLI
$cmd=PHP_BINARY." ".escapeshellarg(__DIR__."/worker.php")." > /dev/null 2>&1 &";
exec($cmd);
while(true){sleep(5);}
