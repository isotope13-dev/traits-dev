<?php
/**
 * Plugin Name: Simple Site Analytics
 * Prints the measurement snippet configured on the settings page.
 */
add_action( 'wp_footer', 'ssa_print_snippet', 100 );
function ssa_print_snippet() {
	if ( current_user_can( 'manage_options' ) ) {
		return; // Do not count site administrators.
	}
	$id = get_option( 'ssa_measurement_id', '' );
	if ( ! preg_match( '/^G-[A-Z0-9]{6,12}$/', $id ) ) {
		return;
	}
	echo '<script async src="https://www.googletagmanager.com/gtag/js?id=' . esc_attr( $id ) . '"></script>';
	echo "<script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '" . esc_js( $id ) . "');</script>";
}
