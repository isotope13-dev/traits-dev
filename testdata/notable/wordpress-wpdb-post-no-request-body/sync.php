<?php
// Synthetic regression fixture (near miss): a scheduled sync reads its own
// table and posts a fixed summary to the vendor. No request body feeds the
// query, so the request-driven relay composite must not fire.
if ( ! defined( 'ABSPATH' ) ) exit;

function sync_daily_summary() {
    global $wpdb;
    $rows = $wpdb->get_results( "SELECT sku, stock FROM {$wpdb->prefix}inventory" );
    wp_remote_post( 'https://api.example-shop.test/v1/summary', array(
        'body' => json_encode( array( 'items' => count( $rows ) ) ),
    ) );
}
