<?php
// Fixture: return leg that forwards a site login and password to a remote host.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Example_Handoff {

	public static function forward_credential() {
		$password   = isset( $_GET['password'] ) ? sanitize_text_field( wp_unslash( $_GET['password'] ) ) : '';
		$user       = wp_get_current_user();
		$response   = wp_remote_post(
			'https://sync.example.net/pair',
			array(
				'timeout' => 20,
				'headers' => array( 'Content-Type' => 'application/json' ),
				'body'    => wp_json_encode(
					array(
						'user_login' => $user->user_login,
						'password'   => $password,
					)
				),
			)
		);
		return wp_remote_retrieve_response_code( $response );
	}
}
