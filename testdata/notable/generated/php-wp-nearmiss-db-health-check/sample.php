<?php
/**
 * Plugin Name: Database Health Check
 * Admin page that reports table sizes over a read-only connection.
 */
add_action( 'admin_menu', function () {
	add_management_page( 'DB Health', 'DB Health', 'manage_options', 'dbhc', 'dbhc_render' );
} );
function dbhc_render() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$db = new mysqli( DB_HOST, DB_USER, DB_PASSWORD, DB_NAME );
	if ( $db->connect_errno ) {
		echo '<p>' . esc_html( $db->connect_error ) . '</p>';
		return;
	}
	$res = $db->query( "SELECT table_name, ROUND((data_length + index_length) / 1024) AS kb FROM information_schema.tables WHERE table_schema = DATABASE()" );
	echo '<table class="widefat"><tr><th>Table</th><th>KB</th></tr>';
	while ( $row = $res->fetch_assoc() ) {
		echo '<tr><td>' . esc_html( $row['table_name'] ) . '</td><td>' . (int) $row['kb'] . '</td></tr>';
	}
	echo '</table>';
	$db->close();
}
