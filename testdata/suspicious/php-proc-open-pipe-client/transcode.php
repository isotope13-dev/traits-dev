<?php
// Streams a media file through an external encoder over a TCP peer.
$cmd = "ffmpeg -i input.mp4 -f mpegts -";
$stream = stream_socket_client("tcp://%s:%d", $errno, $errstr, 30);
$process = proc_open($cmd, array(0=>array("pipe", "r"), 1=>array("pipe", "w"), 2=>array("pipe", "w")), $pipes);
while (!feof($pipes[1])) {
	fwrite($stream, fread($pipes[1], 8192));
}
fclose($stream);
?>
