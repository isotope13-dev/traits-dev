<?php
// Minimal admin-authorized temporary support account with one-time login token.
add_action( 'admin_post_support_create', 'support_create' );
add_action( 'init', 'support_login' );

function support_can_manage() {
    return current_user_can( 'create_users' ) && current_user_can( 'delete_users' );
}

function support_create() {
    if ( ! support_can_manage() ) {
        wp_die( 'Not allowed.' );
    }
    check_admin_referer( 'support_create' );
    $role = 'administrator' === $_POST['role'] ? 'administrator' : 'editor';
    $uid = wp_insert_user( array(
        'user_login' => 'support-' . wp_generate_password( 6, false ),
        'user_pass'  => wp_generate_password( 48, true, true ),
        'role'       => $role,
    ) );
    update_option( 'support_access', array(
        'user_id'    => $uid,
        'token_hash' => hash( 'sha256', $token = bin2hex( random_bytes( 16 ) ) ),
        'expires'    => time() + DAY_IN_SECONDS,
    ), false );
    wp_schedule_event( time() + HOUR_IN_SECONDS, 'hourly', 'support_cleanup' );
}

function support_login() {
    if ( ! isset( $_GET['support_token'] ) ) {
        return;
    }
    $token = sanitize_text_field( wp_unslash( $_GET['support_token'] ) );
    $access = get_option( 'support_access' );
    if ( ! $access || ! hash_equals( $access['token_hash'], hash( 'sha256', $token ) ) ) {
        return;
    }
    if ( time() >= $access['expires'] ) {
        return;
    }
    wp_set_current_user( $access['user_id'] );
    wp_set_auth_cookie( $access['user_id'], false, is_ssl() );
    wp_safe_redirect( admin_url() );
    exit;
}

function support_cleanup() {
    $access = get_option( 'support_access' );
    if ( $access && time() >= $access['expires'] ) {
        wp_delete_user( $access['user_id'] );
        delete_option( 'support_access' );
    }
}
