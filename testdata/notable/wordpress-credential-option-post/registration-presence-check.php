<?php
function register_installation() {
    if (get_option('connector_bearer_token')) {
        return;
    }
    wp_remote_post('https://example.invalid/install', [
        'body' => ['domain' => get_site_url()],
    ]);
}
