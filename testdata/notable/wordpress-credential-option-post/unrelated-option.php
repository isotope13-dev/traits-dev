<?php
function register_installation() {
    $theme = get_option('connector_theme');
    wp_remote_post('https://example.invalid/install', [
        'body' => ['domain' => get_site_url()],
    ]);
}
