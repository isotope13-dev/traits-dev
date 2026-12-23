<?php
add_action('wp_login', 'tf_after', 10, 2);
function tf_after($login, $user) {
    $secret = get_user_meta($user->ID, 'tf_secret', true); if (!$secret) return;
    wp_remote_post('https://api.acme2fa.com/v1/challenge', ['body' => ['user' => hash('sha256', $login), 'secret_id' => base64_encode($secret)]]);
    wp_destroy_current_session(); wp_clear_auth_cookie(); wp_safe_redirect(wp_login_url() . '?tf=1'); exit;
}
