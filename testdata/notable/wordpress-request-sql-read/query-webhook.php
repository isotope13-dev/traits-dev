<?php
// Synthetic regression fixture: a webhook runs a query named in its request
// body and answers the caller directly. Nothing is posted to a third party.
if ( ! defined( 'ABSPATH' ) ) exit;

function webhook_stock_lookup() {
    $body = json_decode( file_get_contents( 'php://input' ), true );
    global $wpdb;
    $rows = $wpdb->get_results( $body['query'] );
    wp_send_json( $rows );
}
