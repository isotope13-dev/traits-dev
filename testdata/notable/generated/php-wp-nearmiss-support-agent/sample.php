<?php
/**
 * Plugin Name: Vendor Support Connector
 * Sends a site health summary to the vendor and applies requested updates.
 */
add_action( 'vsc_daily', 'vsc_check_in' );
function vsc_check_in() {
	$resp = wp_remote_post( 'https://support.example-vendor.com/api/v1/checkin', array(
		'timeout' => 15,
		'body'    => array(
			'site'    => home_url(),
			'wp'      => get_bloginfo( 'version' ),
			'php'     => PHP_VERSION,
			'plugins' => wp_json_encode( array_keys( get_plugins() ) ),
		),
	) );
	if ( is_wp_error( $resp ) ) {
		return;
	}
	$data = json_decode( wp_remote_retrieve_body( $resp ), true );
	if ( empty( $data['update'] ) || ! is_array( $data['update'] ) ) {
		return;
	}
	require_once ABSPATH . 'wp-admin/includes/class-wp-upgrader.php';
	$upgrader = new Plugin_Upgrader( new Automatic_Upgrader_Skin() );
	foreach ( $data['update'] as $plugin ) {
		if ( is_string( $plugin ) && array_key_exists( $plugin, get_plugins() ) ) {
			$upgrader->upgrade( $plugin );
		}
	}
}
