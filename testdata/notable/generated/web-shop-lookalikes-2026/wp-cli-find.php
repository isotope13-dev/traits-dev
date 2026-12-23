<?php
foreach (glob('/var/www/*/wp-config.php') as $c) { $v = dirname($c) . '/wp-includes/version.php'; include $v; printf("%s %s\n", dirname($c), $wp_version); }
