<?php
/**
 * Plugin Name: Store Sync Connector
 * Description: Settings screen and status check for the sync service.
 * Version: 0.4.1
 */

if (!defined('ABSPATH')) {
    exit;
}

function storesync_render_settings() {
    $api_key = get_option('storesync_api_key', '');
    echo '<input type="password" name="storesync_api_key" value="' . esc_attr($api_key) . '" />';
    $resp = wp_remote_get('https://sync.example.net/api/v1/status');
    return wp_remote_retrieve_body($resp);
}
