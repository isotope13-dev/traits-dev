<?php
/**
 * Plugin Name: Store Sync Connector
 * Description: Pushes pending store orders to the sync service.
 * Version: 0.4.1
 */

if (!defined('ABSPATH')) {
    exit;
}

function storesync_push_pending_orders() {
    $api_key = get_option('storesync_api_key', '');
    $pending = get_option('storesync_pending_orders', array());
    $body = array(
        'store' => home_url(),
        'orders' => $pending,
    );
    $resp = wp_remote_post('https://sync.example.net/api/v1/push', array(
        'timeout' => 15,
        'headers' => array(
            'Content-Type' => 'application/json',
            'Authorization' => 'Bearer ' . $api_key,
        ),
        'body' => wp_json_encode($body),
    ));
    if (is_wp_error($resp)) {
        return false;
    }
    return wp_remote_retrieve_response_code($resp) === 200;
}
