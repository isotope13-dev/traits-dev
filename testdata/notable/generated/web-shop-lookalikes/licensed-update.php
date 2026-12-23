<?php
if (hash('sha256', $_POST['license']) !== $stored) { wp_die('Invalid'); } $pkg = download_url('https://updates.example-plugin.com/latest.zip'); $r = unzip_file($pkg, WP_PLUGIN_DIR); unlink($pkg); include WP_PLUGIN_DIR . '/x/x.php';
