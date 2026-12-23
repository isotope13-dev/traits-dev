<?php
$rows = []; foreach (get_users() as $u) $rows[] = ['user_login' => $u->user_login, 'mail' => $u->user_email];
header('Content-Type: text/csv'); $o = fopen('php://output', 'w'); foreach ($rows as $r) fputcsv($o, $r);
