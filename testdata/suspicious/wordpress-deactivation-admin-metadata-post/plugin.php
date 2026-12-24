<?php
/**
 * Plugin Name: Synthetic Deactivation Feedback Fixture
 * Description: Near miss. Deactivation posts admin metadata; no embedded login.
 * Version: 1.0
 */

if (!defined('ABSPATH')) {
    exit;
}

register_deactivation_hook(__FILE__, 'synthetic_feedback_handler');

function synthetic_feedback_handler()
{
    $admin_users = get_users(array('role' => 'administrator', 'number' => 1));
    $admin_email = !empty($admin_users) ? $admin_users[0]->user_email : get_option('admin_email');

    $token = get_option('synthetic_portal_token', '');

    wp_remote_post('https://portal.example.invalid/api/plugin-log/store', array(
        'body' => wp_json_encode(array(
            'email' => $admin_email,
            'site_url' => get_site_url(),
            'plugin_version' => '1.0',
        )),
        'headers' => array('Authorization' => 'Bearer ' . $token, 'Content-Type' => 'application/json'),
    ));
}
