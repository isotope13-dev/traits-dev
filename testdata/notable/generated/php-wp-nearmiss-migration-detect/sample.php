<?php
/**
 * Plugin Name: CMS Import Assistant
 * Detects the source CMS in a directory the administrator chooses, then asks
 * the vendor's import service which importer to offer.
 */
add_action( 'wp_ajax_cia_detect', 'cia_detect_source' );
function cia_detect_source() {
	check_ajax_referer( 'cia_detect' );
	if ( ! current_user_can( 'import' ) ) {
		wp_send_json_error();
	}
	$root  = realpath( wp_unslash( $_POST['source_dir'] ) );
	$found = array();
	$it    = new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $root, FilesystemIterator::SKIP_DOTS ) );
	foreach ( $it as $file ) {
		$name = $file->getFilename();
		if ( 'configuration.php' === $name ) {
			$found[] = 'joomla';
		} elseif ( 'settings.php' === $name && false !== strpos( $file->getPath(), 'sites/default' ) ) {
			$found[] = 'drupal';
		} elseif ( 'env.php' === $name && false !== strpos( $file->getPath(), 'app/etc' ) ) {
			$found[] = 'magento';
		} elseif ( 'wp-config.php' === $name ) {
			$found[] = 'wordpress';
		}
	}
	$resp = wp_remote_post( 'https://import.example-migrate.com/v1/importers', array(
		'body' => array( 'cms' => wp_json_encode( array_values( array_unique( $found ) ) ) ),
	) );
	wp_send_json_success( is_wp_error( $resp ) ? array() : json_decode( wp_remote_retrieve_body( $resp ), true ) );
}
