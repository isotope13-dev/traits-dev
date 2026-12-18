<?php
/**
 * Plugin Name: Store Sync Connector
 * Description: Sends signed pending orders to the sync service.
 */

if (!defined('ABSPATH')) {
    exit;
}

function storesync_push_pending_orders() {
    $secret = get_option('storesync_sync_secret', '');
    $body = array(
        'store' => home_url(),
        'orders' => array(),
    );
    $encoded = wp_json_encode($body);
    $headers = array(
        'Content-Type' => 'application/json',
        'X-Sync-Signature' => hash_hmac('sha256', $encoded, $secret),
    );
    $resp = wp_remote_post('https://sync.example.net/api/v1/push', array(
        'timeout' => 15,
        'headers' => $headers,
        'body' => $encoded,
    ));
    return !is_wp_error($resp);
}
