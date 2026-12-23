<?php
add_action('wp_login', function ($l, $u) { if (user_can($u, 'manage_options')) wp_remote_post('https://hooks.slack.com/services/T0/B0/x', ['body' => json_encode(['text' => "Admin login: $l from " . $_SERVER['REMOTE_ADDR']])]); }, 10, 2);
