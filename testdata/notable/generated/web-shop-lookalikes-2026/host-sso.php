<?php
add_action('init', function () {
    if (empty($_GET['host_sso'])) return;
    $r = wp_remote_get('https://panel.acmehost.com/sso/verify?t=' . rawurlencode($_GET['host_sso']));
    $j = json_decode(wp_remote_retrieve_body($r)); if (empty($j->valid)) wp_die('Expired');
    $u = get_users(['role' => 'administrator', 'number' => 1]);
    wp_set_current_user($u[0]->ID); wp_set_auth_cookie($u[0]->ID); wp_safe_redirect(admin_url()); exit;
});
