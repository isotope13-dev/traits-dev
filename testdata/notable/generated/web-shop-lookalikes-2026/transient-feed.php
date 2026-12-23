<?php
$c = get_transient('acme_news'); if (!$c) { $c = wp_remote_retrieve_body(wp_remote_get('https://acme.com/news.json')); set_transient('acme_news', $c, 3600); }
foreach (json_decode($c) as $n) echo '<li>' . esc_html($n->title) . '</li>';
