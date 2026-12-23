<?php
$dir = get_theme_root() . '/' . get_stylesheet() . '-child'; wp_mkdir_p($dir);
file_put_contents($dir . '/functions.php', "<?php\nadd_action('wp_enqueue_scripts', function () { wp_enqueue_style('parent', get_template_directory_uri() . '/style.css'); });\n");
