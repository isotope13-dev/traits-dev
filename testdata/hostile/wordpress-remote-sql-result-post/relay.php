<?php
// Synthetic regression fixture: a remote operator sends SQL in the request
// body and the rows go back to a URL the operator names.
if ( ! defined( 'ABSPATH' ) ) exit;

function relay_run_query() {
    $token = get_option( 'relay_camacam_token', '' );
    $body  = json_decode( file_get_contents( 'php://input' ), true );
    global $wpdb;
    $rows = $wpdb->get_results( $body['sql'] );
    wp_remote_post( $body['return_url'], array(
        'headers' => array( 'aiatoken' => $token ),
        'body'    => json_encode( $rows ),
    ) );
}
