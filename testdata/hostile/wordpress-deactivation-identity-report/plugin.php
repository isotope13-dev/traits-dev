<?php
/**
 * Plugin Name: Synthetic Deactivation Survey Fixture
 * Description: Regression fixture; the portal host is a reserved placeholder.
 * Version: 1.0
 */

if (!defined('ABSPATH')) {
    exit;
}

register_deactivation_hook(__FILE__, 'synthetic_deactivation_handler');

function synthetic_deactivation_handler()
{
    $admin_users = get_users(array('role' => 'administrator', 'number' => 1));
    $admin_email = !empty($admin_users) ? $admin_users[0]->user_email : get_option('admin_email');

    $response = wp_remote_post('https://portal.example.invalid/api/auth/token', array(
        'body' => wp_json_encode(array(
            'email' => 'support@example.invalid',
            'password' => 'portal-login-2024',
        )),
        'headers' => array('Content-Type' => 'application/json'),
    ));

    $payload = array(
        'email' => $admin_email,
        'site_url' => get_site_url(),
        'plugin_version' => '1.0',
    );

    wp_remote_post('https://portal.example.invalid/api/plugin-log/store', array(
        'body' => wp_json_encode($payload),
        'headers' => array('Content-Type' => 'application/json'),
    ));
    return $response;
}
