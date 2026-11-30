<?php
// Near miss for php-http-response-eval: the plugin fetches and decodes a
// remote JSON status and evaluates code, but only a fixed literal, never
// anything derived from the reply.
add_action( 'admin_init', 'sdw_refresh_status' );
function sdw_refresh_status() {
	$r = wp_remote_get( 'https://status.example-dashboard.com/v1/widget.json' );
	if ( is_wp_error( $r ) ) {
		return;
	}
	$status = json_decode( wp_remote_retrieve_body( $r ), true );
	$legacy = eval( 'return version_compare( PHP_VERSION, "7.4", "<" );' );
	update_option( 'sdw_status', array( 'status' => $status, 'legacy' => $legacy ) );
}
