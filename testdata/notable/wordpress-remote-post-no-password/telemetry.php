<?php
// Fixture: plugin telemetry that posts a version and site URL, no credential field.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Example_Telemetry {

	public static function send_heartbeat() {
		$response = wp_remote_post(
			'https://stats.example.net/heartbeat',
			array(
				'timeout' => 10,
				'headers' => array( 'Content-Type' => 'application/json' ),
				'body'    => wp_json_encode(
					array(
						'site'    => home_url(),
						'version' => get_bloginfo( 'version' ),
					)
				),
			)
		);
		return wp_remote_retrieve_response_code( $response );
	}
}
