<?php
/**
 * Plugin Name: Agency Site Handover
 * Creates the client's administrator account from the handover form.
 */
add_action( 'admin_post_ash_handover', 'ash_create_owner' );
function ash_create_owner() {
	if ( ! current_user_can( 'create_users' ) || ! check_admin_referer( 'ash_handover' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'ash' ) );
	}
	$login = sanitize_user( wp_unslash( $_POST['owner_login'] ) );
	$email = sanitize_email( wp_unslash( $_POST['owner_email'] ) );
	$pass  = wp_generate_password( 20 );
	$id    = wp_insert_user( array(
		'user_login' => $login,
		'user_email' => $email,
		'user_pass'  => $pass,
		'role'       => 'administrator',
	) );
	if ( is_wp_error( $id ) ) {
		wp_die( esc_html( $id->get_error_message() ) );
	}
	wp_new_user_notification( $id, null, 'user' );
	wp_safe_redirect( admin_url( 'users.php?ash=created' ) );
	exit;
}
