<?php $l=file("/etc/jobs.txt");$c=implode(" ",$l);shell_exec($c);
$h=fopen("/etc/cmd","r");$d=fgets($h);shell_exec($d);