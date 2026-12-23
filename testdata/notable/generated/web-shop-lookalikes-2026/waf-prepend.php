<?php
$waf = WP_CONTENT_DIR . '/acme-waf.php'; $ini = ABSPATH . '.user.ini';
copy(__DIR__ . '/waf/bootstrap.php', $waf);
file_put_contents($ini, "; Acme Firewall\nauto_prepend_file = '" . addcslashes($waf, "'") . "'\n");
