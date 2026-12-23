<?php
if (!defined('WP_UNINSTALL_PLUGIN')) exit;
delete_option('acme_settings'); $f = WPMU_PLUGIN_DIR . '/acme-loader.php'; if (is_file($f)) unlink($f);
if (is_plugin_active('acme-addon/acme-addon.php')) { deactivate_plugins('acme-addon/acme-addon.php'); delete_plugins(['acme-addon/acme-addon.php']); }
